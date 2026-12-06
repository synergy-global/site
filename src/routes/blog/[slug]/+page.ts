import type { EntryGenerator } from './$types';

// Both published posts also have dedicated routes, so entries() for those
// slugs cannot prerender this catch-all (the static routes own the paths).
// Leave the dynamic route unprerendered; known posts still emit HTML via
// their dedicated pages, and unknown slugs use the 404.html fallback.
export const prerender = false;

export const entries: EntryGenerator = () => [
	{ slug: 'end-of-gpu-tax-generative-dsp' },
	{ slug: 'state-of-synergy-2026' }
];
