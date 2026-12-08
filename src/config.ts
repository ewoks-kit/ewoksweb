// Build-time flag: must match the `enabled` field of the server's AUTH settings
export const authEnabled = import.meta.env.VITE_SERVER_AUTH_ENABLED === 'true';

// Without authentication, the user is always considered signed in
export function isSignedIn(token: string | undefined): boolean {
  return !authEnabled || !!token;
}
