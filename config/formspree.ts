const endpoint = (import.meta as any).env?.VITE_FORMSPREE_ENDPOINT as string | undefined;

/**
 * URL du endpoint Formspree, chargée depuis une variable d'environnement Vite.
 *
 */
export const FORMSPREE_ENDPOINT = endpoint ?? '';

export const hasFormspreeEndpoint = Boolean(FORMSPREE_ENDPOINT);

