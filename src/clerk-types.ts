import type { ClerkService } from 'ngx-clerk';

type ClerkInstance = NonNullable<ReturnType<ClerkService['clerk']>>;

export type UserResource = NonNullable<ClerkInstance['user']>;
export type EmailAddressResource = UserResource['emailAddresses'][number];
export type ExternalAccountResource = UserResource['externalAccounts'][number];
export type SessionWithActivitiesResource = Awaited<ReturnType<UserResource['getSessions']>>[number];
export type OAuthStrategy = Parameters<UserResource['createExternalAccount']>[0]['strategy'];