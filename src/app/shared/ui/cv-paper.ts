
import { Component, computed, input } from '@angular/core';

export type CvPaperVariant = 0 | 1 | 2 | 3 | 4;

@Component({
  selector: 'app-cv-paper',
  template: `
    @if (variant() === 0) {
      <article class="h-full overflow-hidden bg-white text-[#172033]">
        <header class="border-b border-[#e5e9ef] px-[9%] pt-[10%] pb-[7%]">
          <div class="flex items-center gap-[7%]">
            <div class="flex size-[19%] shrink-0 items-center justify-center rounded-full bg-[#e8f3ed] text-[0.85rem] font-bold text-[#087b50]">
              {{ initials() }}
            </div>

            <div class="min-w-0 flex-1">
              <h2 class="text-[1.05rem] font-extrabold leading-[1.1] tracking-[-0.045em] sm:text-[1.2rem]">
                {{ name() }}
              </h2>

              <p class="mt-1 text-[0.48rem] font-semibold tracking-[0.12em] text-[#078353] uppercase sm:text-[0.55rem]">
                {{ role() }}
              </p>

              <div class="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[0.38rem] text-[#657084] sm:text-[0.43rem]">
                <span>Harare, Zimbabwe</span>
                <span>·</span>
                <span>sample&#64;email.com</span>
                <span>·</span>
                <span>+263 77 123 4567</span>
              </div>
            </div>
          </div>
        </header>

        <div class="px-[9%] py-[7%]">
          <section>
            <h3 class="text-[0.48rem] font-bold tracking-[0.16em] text-[#087b50] uppercase sm:text-[0.53rem]">
              Professional profile
            </h3>

            <p class="mt-2 text-[0.46rem] leading-[1.65] text-[#566174] sm:text-[0.5rem]">
              {{ profile }}
            </p>
          </section>

          <section class="mt-[7%]">
            <h3 class="text-[0.48rem] font-bold tracking-[0.16em] text-[#087b50] uppercase sm:text-[0.53rem]">
              Experience
            </h3>

            <div class="mt-3 space-y-4">
              <div class="relative border-l border-[#dce5df] pl-3">
                <div class="absolute -left-[3px] top-1 size-1.5 rounded-full bg-[#078353]"></div>

                <div class="flex items-start justify-between gap-2">
                  <div>
                    <h4 class="text-[0.51rem] font-bold sm:text-[0.57rem]">
                      Software Developer
                    </h4>
                    <p class="mt-0.5 text-[0.43rem] font-medium text-[#078353]">
                      Blexta Technologies
                    </p>
                  </div>

                  <span class="whitespace-nowrap text-[0.37rem] text-[#7c8798]">
                    2024 — Present
                  </span>
                </div>

                <p class="mt-1.5 text-[0.43rem] leading-[1.6] text-[#667085]">
                  Develop business applications, APIs and digital platforms.
                  Collaborate on requirements, implementation and deployment.
                </p>

                <div class="mt-1.5 flex flex-wrap gap-1">
                  <span class="rounded-sm bg-[#f0f4f2] px-1.5 py-1 text-[0.35rem] text-[#4c5b66]">Spring Boot</span>
                  <span class="rounded-sm bg-[#f0f4f2] px-1.5 py-1 text-[0.35rem] text-[#4c5b66]">Angular</span>
                  <span class="rounded-sm bg-[#f0f4f2] px-1.5 py-1 text-[0.35rem] text-[#4c5b66]">REST APIs</span>
                </div>
              </div>

              <div class="relative border-l border-[#dce5df] pl-3">
                <div class="absolute -left-[3px] top-1 size-1.5 rounded-full bg-[#078353]"></div>

                <div class="flex items-start justify-between gap-2">
                  <div>
                    <h4 class="text-[0.51rem] font-bold sm:text-[0.57rem]">
                      Junior Developer
                    </h4>
                    <p class="mt-0.5 text-[0.43rem] font-medium text-[#078353]">
                      ClicknPay
                    </p>
                  </div>

                  <span class="whitespace-nowrap text-[0.37rem] text-[#7c8798]">
                    2023 — 2024
                  </span>
                </div>

                <p class="mt-1.5 text-[0.43rem] leading-[1.6] text-[#667085]">
                  Supported payment system development, integration and
                  application maintenance.
                </p>
              </div>
            </div>
          </section>

          <section class="mt-[7%]">
            <h3 class="text-[0.48rem] font-bold tracking-[0.16em] text-[#087b50] uppercase sm:text-[0.53rem]">
              Education
            </h3>

            <div class="mt-2">
              <h4 class="text-[0.5rem] font-bold sm:text-[0.56rem]">
                BSc Business Management Systems
              </h4>

              <p class="mt-1 text-[0.43rem] text-[#667085]">
                University of Zimbabwe
              </p>

              <p class="mt-1 text-[0.38rem] text-[#7c8798]">
                2023 — 2027
              </p>
            </div>
          </section>

          <section class="mt-[7%]">
            <h3 class="text-[0.48rem] font-bold tracking-[0.16em] text-[#087b50] uppercase sm:text-[0.53rem]">
              Core competencies
            </h3>

            <div class="mt-2 flex flex-wrap gap-x-2 gap-y-1.5">
              @for (skill of skills; track skill) {
                <span class="border-b border-[#dce5df] pb-1 text-[0.4rem] text-[#4b5565] sm:text-[0.44rem]">
                  {{ skill }}
                </span>
              }
            </div>
          </section>
        </div>
      </article>
    }

    @if (variant() === 1) {
      <article class="grid h-full grid-cols-[36%_64%] overflow-hidden bg-white text-[#172033]">
        <aside class="flex flex-col bg-[#172b3c] px-[11%] py-[12%] text-white">
          <div class="mx-auto flex aspect-square w-[65%] items-center justify-center rounded-full border border-white/20 bg-[#294354] text-[0.8rem] font-bold tracking-wider">
            {{ initials() }}
          </div>

          <div class="mt-[12%] text-center">
            <h2 class="text-[0.78rem] font-extrabold leading-tight tracking-[-0.04em] sm:text-[0.9rem]">
              {{ name() }}
            </h2>

            <p class="mt-2 text-[0.4rem] leading-relaxed tracking-[0.12em] text-[#a9d5c2] uppercase sm:text-[0.46rem]">
              {{ role() }}
            </p>
          </div>

          <section class="mt-[16%]">
            <h3 class="border-b border-white/20 pb-2 text-[0.45rem] font-bold tracking-[0.16em] uppercase sm:text-[0.5rem]">
              Contact
            </h3>

            <div class="mt-2 space-y-2 text-[0.39rem] leading-relaxed text-[#d3dee5] sm:text-[0.43rem]">
              <p>Harare, Zimbabwe</p>
              <p>sample&#64;email.com</p>
              <p>+263 77 123 4567</p>
              <p>linkedin.com/in/sample</p>
            </div>
          </section>

          <section class="mt-[15%]">
            <h3 class="border-b border-white/20 pb-2 text-[0.45rem] font-bold tracking-[0.16em] uppercase sm:text-[0.5rem]">
              Skills
            </h3>

            <div class="mt-3 space-y-2.5">
              @for (skill of sidebarSkills; track skill.name) {
                <div>
                  <p class="text-[0.4rem] text-[#e5edf1] sm:text-[0.44rem]">
                    {{ skill.name }}
                  </p>

                  <div class="mt-1 h-1 overflow-hidden rounded-full bg-white/15">
                    <div
                      class="h-full rounded-full bg-[#7ed2ac]"
                      [style.width.%]="skill.level"
                    ></div>
                  </div>
                </div>
              }
            </div>
          </section>

          <section class="mt-[15%]">
            <h3 class="border-b border-white/20 pb-2 text-[0.45rem] font-bold tracking-[0.16em] uppercase sm:text-[0.5rem]">
              Education
            </h3>

            <div class="mt-3">
              <p class="text-[0.44rem] font-semibold leading-relaxed sm:text-[0.48rem]">
                BSc Business Management Systems
              </p>

              <p class="mt-1 text-[0.39rem] leading-relaxed text-[#b9cbd5]">
                University of Zimbabwe
              </p>

              <p class="mt-1 text-[0.37rem] text-[#92a8b6]">
                2023 — 2027
              </p>
            </div>
          </section>
        </aside>

        <div class="px-[9%] py-[10%]">
          <section>
            <h3 class="flex items-center gap-2 text-[0.48rem] font-bold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              <span class="h-1.5 w-1.5 rounded-full bg-[#087b50]"></span>
              About me
            </h3>

            <p class="mt-2 text-[0.45rem] leading-[1.7] text-[#596477] sm:text-[0.49rem]">
              {{ profile }}
            </p>
          </section>

          <section class="mt-[10%]">
            <h3 class="flex items-center gap-2 text-[0.48rem] font-bold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              <span class="h-1.5 w-1.5 rounded-full bg-[#087b50]"></span>
              Experience
            </h3>

            <div class="mt-3 space-y-4">
              @for (job of experiences; track job.company) {
                <div>
                  <div class="flex items-start justify-between gap-1">
                    <div>
                      <h4 class="text-[0.5rem] font-bold leading-tight sm:text-[0.56rem]">
                        {{ job.title }}
                      </h4>

                      <p class="mt-1 text-[0.42rem] font-medium text-[#087b50]">
                        {{ job.company }}
                      </p>
                    </div>

                    <span class="text-[0.36rem] text-[#8490a0]">
                      {{ job.period }}
                    </span>
                  </div>

                  <p class="mt-1.5 text-[0.42rem] leading-[1.65] text-[#667085] sm:text-[0.46rem]">
                    {{ job.description }}
                  </p>
                </div>
              }
            </div>
          </section>

          <section class="mt-[10%]">
            <h3 class="flex items-center gap-2 text-[0.48rem] font-bold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              <span class="h-1.5 w-1.5 rounded-full bg-[#087b50]"></span>
              Selected projects
            </h3>

            <div class="mt-3 space-y-3">
              @for (project of projects; track project.name) {
                <div>
                  <h4 class="text-[0.48rem] font-bold sm:text-[0.52rem]">
                    {{ project.name }}
                  </h4>

                  <p class="mt-1 text-[0.4rem] leading-relaxed text-[#667085] sm:text-[0.44rem]">
                    {{ project.description }}
                  </p>
                </div>
              }
            </div>
          </section>
        </div>
      </article>
    }

    @if (variant() === 2) {
      <article class="h-full overflow-hidden bg-white text-[#182438]">
        <header class="px-[9%] pt-[10%]">
          <div class="flex items-center justify-between">
            <span class="text-[0.4rem] font-bold tracking-[0.2em] text-[#718096] uppercase">
              Curriculum vitae
            </span>

            <span class="rounded-sm bg-[#f1f5f9] px-2 py-1 text-[0.36rem] font-semibold text-[#475569]">
              Graduate
            </span>
          </div>

          <h2 class="mt-5 text-[1.25rem] font-black leading-[0.98] tracking-[-0.06em] sm:text-[1.45rem]">
            {{ name() }}
          </h2>

          <p class="mt-2 text-[0.48rem] font-semibold text-[#64748b] sm:text-[0.53rem]">
            {{ role() }}
          </p>

          <div class="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[0.39rem] text-[#7b8797] sm:text-[0.43rem]">
            <span>Harare, Zimbabwe</span>
            <span>sample&#64;email.com</span>
            <span>+263 77 123 4567</span>
          </div>

          <div class="mt-5 h-px bg-[#dce3eb]"></div>
        </header>

        <div class="px-[9%] py-[7%]">
          <section>
            <h3 class="text-[0.49rem] font-extrabold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              Profile
            </h3>

            <p class="mt-2 text-[0.45rem] leading-[1.7] text-[#596477] sm:text-[0.49rem]">
              {{ graduateProfile }}
            </p>
          </section>

          <section class="mt-[8%]">
            <h3 class="text-[0.49rem] font-extrabold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              Education
            </h3>

            <div class="mt-3 border-l-2 border-[#182438] pl-3">
              <h4 class="text-[0.52rem] font-bold sm:text-[0.57rem]">
                BSc Business Management Systems
              </h4>

              <p class="mt-1 text-[0.44rem] text-[#526176]">
                University of Zimbabwe
              </p>

              <p class="mt-1 text-[0.39rem] text-[#8490a0]">
                2023 — 2027
              </p>

              <p class="mt-1.5 text-[0.42rem] leading-relaxed text-[#657184]">
                Relevant focus: Business systems, software development,
                databases and process design.
              </p>
            </div>
          </section>

          <section class="mt-[8%]">
            <h3 class="text-[0.49rem] font-extrabold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              Projects
            </h3>

            <div class="mt-3 space-y-3">
              @for (project of projects; track project.name) {
                <div class="border-l-2 border-[#dce3eb] pl-3">
                  <h4 class="text-[0.49rem] font-bold sm:text-[0.54rem]">
                    {{ project.name }}
                  </h4>

                  <p class="mt-1 text-[0.42rem] leading-[1.65] text-[#667085] sm:text-[0.46rem]">
                    {{ project.description }}
                  </p>
                </div>
              }
            </div>
          </section>

          <section class="mt-[8%]">
            <h3 class="text-[0.49rem] font-extrabold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              Experience
            </h3>

            <div class="mt-3">
              <h4 class="text-[0.5rem] font-bold sm:text-[0.55rem]">
                Junior Developer
              </h4>

              <p class="mt-1 text-[0.43rem] text-[#526176]">
                ClicknPay · 2023 — 2024
              </p>

              <p class="mt-1.5 text-[0.42rem] leading-[1.65] text-[#667085] sm:text-[0.46rem]">
                Contributed to application development, troubleshooting,
                system integrations and technical support.
              </p>
            </div>
          </section>

          <section class="mt-[8%]">
            <h3 class="text-[0.49rem] font-extrabold tracking-[0.12em] uppercase sm:text-[0.53rem]">
              Technical skills
            </h3>

            <div class="mt-2 flex flex-wrap gap-1.5">
              @for (skill of skills; track skill) {
                <span class="rounded-sm bg-[#f1f4f7] px-2 py-1 text-[0.39rem] text-[#425166] sm:text-[0.43rem]">
                  {{ skill }}
                </span>
              }
            </div>
          </section>
        </div>
      </article>
    }

    @if (variant() === 3) {
      <article class="flex h-full flex-col overflow-hidden bg-white text-[#172033]">
        <header class="bg-navy px-[8%] py-[8%] text-white">
          <p class="text-[0.4rem] font-semibold tracking-[0.18em] text-green-bright uppercase">
            Curriculum vitae
          </p>
          <h2 class="mt-2 text-[1.15rem] font-extrabold leading-none tracking-[-0.04em]">
            {{ name() }}
          </h2>
          <p class="mt-2 text-[0.48rem] text-[#c8d4c4]">{{ role() }} · Harare</p>
        </header>
        <div class="grid flex-1 grid-cols-[38%_62%]">
          <aside class="bg-[#f4f7f2] px-[10%] py-[8%]">
            <h3 class="text-[0.42rem] font-bold tracking-[0.14em] text-green-ink uppercase">Skills</h3>
            <ul class="mt-3 space-y-1.5">
              @for (skill of skills; track skill) {
                <li class="text-[0.42rem] leading-snug text-[#3d4a44]">{{ skill }}</li>
              }
            </ul>
            <h3 class="mt-5 text-[0.42rem] font-bold tracking-[0.14em] text-green-ink uppercase">
              Contact
            </h3>
            <p class="mt-2 text-[0.4rem] leading-relaxed text-[#526056]">
              sample&#64;email.com<br />
              +263 77 123 4567
            </p>
          </aside>
          <div class="px-[8%] py-[8%]">
            <h3 class="text-[0.42rem] font-bold tracking-[0.14em] text-green-ink uppercase">
              Experience
            </h3>
            <div class="mt-3 space-y-3">
              @for (job of experiences; track job.company) {
                <div>
                  <p class="text-[0.5rem] font-bold">{{ job.title }}</p>
                  <p class="text-[0.4rem] text-green-ink">{{ job.company }} · {{ job.period }}</p>
                </div>
              }
            </div>
            <h3 class="mt-4 text-[0.42rem] font-bold tracking-[0.14em] text-green-ink uppercase">
              Education
            </h3>
            <p class="mt-2 text-[0.46rem] font-semibold">BSc Business Management Systems</p>
            <p class="text-[0.4rem] text-[#667085]">University of Zimbabwe · 2023 — 2027</p>
          </div>
        </div>
      </article>
    }

    @if (variant() === 4) {
      <article class="h-full overflow-hidden bg-white text-[#172033]">
        <header class="px-[10%] pt-[12%]">
          <h2 class="font-display text-[1.55rem] leading-[0.95] font-medium tracking-[-0.04em]">
            {{ name() }}
          </h2>
          <div class="mt-4 h-1 w-12 rounded-full bg-green"></div>
          <p class="mt-4 text-[0.5rem] font-semibold tracking-[0.16em] text-green-ink uppercase">
            {{ role() }}
          </p>
          <p class="mt-3 max-w-[16rem] text-[0.46rem] leading-relaxed text-[#667085]">
            {{ profile }}
          </p>
        </header>
        <div class="mt-6 space-y-4 px-[10%]">
          @for (job of experiences; track job.company) {
            <div class="border-t border-[#e7eee4] pt-3">
              <div class="flex items-baseline justify-between gap-3">
                <p class="text-[0.52rem] font-bold">{{ job.title }}</p>
                <p class="text-[0.38rem] text-[#8490a0]">{{ job.period }}</p>
              </div>
              <p class="mt-1 text-[0.42rem] text-green-ink">{{ job.company }}</p>
            </div>
          }
          <div class="border-t border-[#e7eee4] pt-3">
            <p class="text-[0.42rem] font-bold tracking-[0.14em] text-green-ink uppercase">Education</p>
            <p class="mt-2 text-[0.48rem] font-semibold">BSc Business Management Systems</p>
            <p class="text-[0.4rem] text-[#667085]">University of Zimbabwe</p>
          </div>
        </div>
      </article>
    }
  `,
  host: {
    class: 'block h-full',
  },
})
export class CvPaper {
  readonly variant = input<CvPaperVariant>(0);
  readonly name = input('Tadiwa Blessed');
  readonly role = input('Software Developer');

  protected readonly initials = computed(() =>
    this.name()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join(''),
  );

  protected readonly profile =
    'Software developer passionate about building useful digital products. Experienced in developing applications, integrating APIs and solving business problems through technology.';

  protected readonly graduateProfile =
    'Motivated graduate with a foundation in business systems, software development and analytical problem-solving. Interested in applying technology to improve business operations and deliver practical solutions.';

  protected readonly skills = [
    'Java',
    'Spring Boot',
    'Angular',
    'React',
    'MySQL',
    'REST APIs',
    'Git',
    'UI Design',
  ];

  protected readonly sidebarSkills = [
    { name: 'Java & Spring Boot', level: 85 },
    { name: 'Angular & React', level: 78 },
    { name: 'Database design', level: 72 },
    { name: 'REST APIs', level: 88 },
    { name: 'Problem solving', level: 82 },
  ];

  protected readonly experiences = [
    {
      title: 'Software Developer',
      company: 'Blexta Technologies',
      period: '2024 — Present',
      description:
        'Building web applications, developing APIs and transforming business requirements into software solutions.',
    },
    {
      title: 'Junior Developer',
      company: 'ClicknPay',
      period: '2023 — 2024',
      description:
        'Worked on digital payment solutions, system integrations, troubleshooting and application improvements.',
    },
  ];

  protected readonly projects = [
    {
      name: 'FinPulse',
      description:
        'A financial dashboard for tracking transactions, analysing financial data and presenting insights.',
    },
    {
      name: 'Business Management System',
      description:
        'A web-based platform designed to streamline records, workflows and operational processes.',
    },
  ];
}
