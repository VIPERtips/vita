import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { GoogleAuth } from 'google-auth-library';

loadEnv(resolve('.env'));

const project = process.env.VERTEX_PROJECT?.trim() ?? '';
const location = process.env.VERTEX_LOCATION?.trim() || 'us-central1';
const model = process.env.VERTEX_MODEL?.trim() || 'gemini-2.5-flash';
const apiKey = process.env.VERTEX_API_KEY?.trim() ?? '';
const credentialsFile = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim() ?? '';

const layouts = {
  professional: 'Lead with experience, then education, then a short skills list.',
  modern: 'Keep skills short. Put experience in plain lines a recruiter can scan.',
  graduate: 'Lead with education and projects. Leave jobs empty if none were provided.',
  compact: 'Keep each detail to one short sentence so the page stays brief.',
  editorial: 'Open with a stronger summary, then the experience that supports it.',
};

const schema = {
  type: 'OBJECT',
  properties: {
    role: { type: 'STRING' },
    summary: { type: 'STRING' },
    experience: { type: 'ARRAY', items: entrySchema() },
    education: { type: 'ARRAY', items: entrySchema() },
    projects: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { title: { type: 'STRING' }, detail: { type: 'STRING' } },
        required: ['title', 'detail'],
      },
    },
    skills: { type: 'ARRAY', items: { type: 'STRING' } },
    letter: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['role', 'summary', 'experience', 'education', 'projects', 'skills', 'letter'],
};

export async function generateDocument(input) {
  const request = normalise(input);
  if (!request.profile) {
    throw new Error('Add what you have actually done before building this.');
  }
  if (!request.job) {
    throw new Error('Paste the target job so the wording can follow that role.');
  }

  const raw = await callVertex(prompt(request));
  return keepHonest(request, raw);
}

export function keepHonest(request, raw) {
  const source = `${request.name}\n${request.role}\n${request.focus}\n${request.contact}\n${request.profile}\n${request.job}`;
  const facts = `${request.name}\n${request.role}\n${request.focus}\n${request.contact}\n${request.profile}`;
  const experience = (raw.experience ?? []).map((item) => cleanEntry(item, facts)).filter(Boolean);
  const education = (raw.education ?? []).map((item) => cleanEntry(item, facts)).filter(Boolean);
  const projects = (raw.projects ?? [])
    .filter((item) => appears(facts, item.title))
    .map((item) => ({ title: item.title.trim(), detail: cleanDetail(item.detail ?? '', facts) }));
  const skills = (raw.skills ?? []).map((skill) => String(skill).trim()).filter((skill) => appears(facts, skill)).slice(0, 12);
  const letter = (raw.letter ?? [])
    .map((paragraph) => String(paragraph).trim())
    .filter((paragraph) => paragraph && yearsAreKnown(paragraph, facts))
    .slice(0, 4);
  const notes = [];
  if ((raw.experience ?? []).length > experience.length || (raw.education ?? []).length > education.length) {
    notes.push('A role or qualification that was not in your notes was left out.');
  }
  if ((raw.skills ?? []).length > skills.length) {
    notes.push('Skills that were not in your notes were left out, including vacancy keywords you did not mention.');
  }
  if (request.kind === 'cover-letter' && letter.length === 0) {
    notes.push('No letter was kept, because the draft added details that were not in your notes.');
  }

  return {
    templateId: request.templateId,
    variant: variantFor(request.templateId),
    document: {
      name: request.name,
      role: request.role || String(raw.role ?? '').trim(),
      contact: request.contact,
      summary: cleanDetail(String(raw.summary ?? ''), facts),
      experience,
      education,
      projects,
      skills,
    },
    letter: request.kind === 'cover-letter' ? letter : [],
    note: notes.join(' ') || 'Only facts from your notes are on the page. Check every line before you use it.',
    sourceChecked: source.length > 0,
  };
}

function listen() {
  const port = Number(process.env.DRAFT_PORT || 8787);
  const server = createServer(async (req, res) => {
    if (req.method === 'GET' && req.url === '/api/health') {
      send(res, 200, { ok: true, configured: Boolean(project) });
      return;
    }
    if (req.method !== 'POST' || req.url !== '/api/generate') {
      send(res, 404, { error: 'Not found.' });
      return;
    }
    try {
      const body = JSON.parse(await readBody(req));
      send(res, 200, await generateDocument(body));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'The draft could not be written.';
      const status = /not configured|VERTEX_PROJECT|credential/i.test(message) ? 503 : 400;
      send(res, status, { error: message });
    }
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Draft server listening on http://127.0.0.1:${port}`);
  });
}

async function callVertex(text) {
  if (!project) {
    throw new Error('Vertex is not configured. Set VERTEX_PROJECT, VERTEX_LOCATION, and VERTEX_MODEL in .env, plus VERTEX_API_KEY or a Google application credential.');
  }
  const url = `https://${location}-aiplatform.googleapis.com/v1/projects/${project}/locations/${location}/publishers/google/models/${model}:generateContent`;
  const headers = { 'content-type': 'application/json' };
  if (apiKey) {
    headers['x-goog-api-key'] = apiKey;
  } else {
    headers.authorization = `Bearer ${await accessToken()}`;
  }
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    }),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = payload?.error?.message || `Vertex returned ${response.status}.`;
    throw new Error(detail);
  }
  const textOut = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('') ?? '';
  if (!textOut) {
    throw new Error('Vertex returned an empty draft.');
  }
  return JSON.parse(stripFence(textOut));
}

async function accessToken() {
  if (credentialsFile && !existsSync(credentialsFile)) {
    throw new Error('The Google credentials file was not found. Check GOOGLE_APPLICATION_CREDENTIALS in .env.');
  }
  try {
    const auth = new GoogleAuth({
      scopes: 'https://www.googleapis.com/auth/cloud-platform',
      ...(credentialsFile ? { keyFilename: credentialsFile } : {}),
    });
    const client = await auth.getClient();
    const token = await client.getAccessToken();
    if (!token.token) {
      throw new Error('missing token');
    }
    return token.token;
  } catch (error) {
    if (error instanceof Error && /credentials file was not found/i.test(error.message)) {
      throw error;
    }
    throw new Error('Vertex is not configured. Set VERTEX_API_KEY, or sign in with a Google application credential (GOOGLE_APPLICATION_CREDENTIALS).');
  }
}

function prompt(request) {
  const layout = layouts[request.templateId] ?? layouts.professional;
  const task =
    request.kind === 'cover-letter'
      ? 'Write a short cover letter in letter paragraphs. Do not write the CV sections.'
      : request.kind === 'tailor'
        ? 'Rewrite the CV so the true facts that match this vacancy come first. Use the vacancy wording only where it describes something already in the notes.'
        : 'Write a CV from the notes, shaped for this target job.';
  return [
    'You write career documents for Vita.',
    task,
    `Layout: ${request.templateId}. ${layout}`,
    'Rules:',
    '- Use only facts in the notes. Never invent employers, dates, qualifications, tools, duties, or numbers.',
    '- If a section has no facts, return an empty list.',
    '- A vacancy keyword may appear only when the notes already describe that skill or duty.',
    '- Prefer the vacancy\'s own words when they truthfully match the notes, so the page is easy for an applicant tracking system to scan.',
    '- Plain headings and short sentences. No tables, icons, or claims of employment results.',
    '- For a CV, letter must be an empty array. For a cover letter, the CV arrays must be empty and letter holds 2 or 3 paragraphs.',
    `Name to print: ${request.name}`,
    `Role they asked for: ${request.role || 'not stated'}`,
    `Focus: ${request.focus || 'not stated'}`,
    'Notes:',
    request.profile,
    'Target job:',
    request.job,
  ].join('\n');
}

function normalise(input) {
  const kind = ['cv', 'tailor', 'cover-letter'].includes(input?.kind) ? input.kind : 'cv';
  const templateId = layouts[input?.templateId] ? input.templateId : 'professional';
  return {
    kind,
    templateId,
    name: clip(input?.name, 120),
    role: clip(input?.role, 160),
    focus: clip(input?.focus, 160),
    contact: clip(input?.contact, 240),
    profile: clip(input?.profile, 12000),
    job: clip(input?.job, 12000),
  };
}

function cleanEntry(item, facts) {
  const title = String(item?.title ?? '').trim();
  const organisation = String(item?.organisation ?? '').trim();
  if (!appears(facts, title) && !appears(facts, organisation)) {
    return null;
  }
  return {
    title,
    organisation: appears(facts, organisation) ? organisation : '',
    dates: appears(facts, item?.dates) ? String(item.dates).trim() : '',
    detail: cleanDetail(String(item?.detail ?? ''), facts),
  };
}

function cleanDetail(detail, facts) {
  const text = detail.trim();
  if (!text) {
    return '';
  }
  const numbers = text.match(/\d[\d,]*(?:\.\d+)?%?/g) ?? [];
  const known = norm(facts);
  if (numbers.some((number) => !known.includes(number.toLowerCase()))) {
    return '';
  }
  return text;
}

function yearsAreKnown(paragraph, facts) {
  const years = paragraph.match(/\b(?:19|20)\d{2}\b/g) ?? [];
  return years.every((year) => facts.includes(year));
}

function appears(facts, value) {
  const needle = norm(value ?? '');
  return needle.length >= 3 && norm(facts).includes(needle);
}

function norm(value) {
  return String(value).toLowerCase().replace(/\s+/g, ' ').trim();
}

function clip(value, max) {
  return String(value ?? '').trim().slice(0, max);
}

function variantFor(templateId) {
  return { professional: 0, modern: 1, graduate: 2, compact: 3, editorial: 4 }[templateId] ?? 0;
}

function entrySchema() {
  return {
    type: 'OBJECT',
    properties: {
      title: { type: 'STRING' },
      organisation: { type: 'STRING' },
      dates: { type: 'STRING' },
      detail: { type: 'STRING' },
    },
    required: ['title', 'organisation', 'dates', 'detail'],
  };
}

function stripFence(text) {
  return text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
}

function loadEnv(file) {
  if (!existsSync(file)) {
    return;
  }
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) {
      continue;
    }
    process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
}

function readBody(req) {
  return new Promise((resolveBody, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolveBody(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function send(res, status, payload) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(payload));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  listen();
}
