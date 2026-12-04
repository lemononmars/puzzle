import { findRhymes } from '#lib/server/thai-rhymes.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const query = (url.searchParams.get('q') ?? '').trim().slice(0, 100);
	const syllables = url.searchParams.get('syllables') === 'any' ? 'any' : 'match';
	const vowel = url.searchParams.get('vowel') === 'both' ? 'both' : 'match';
	const tone = url.searchParams.get('tone') === 'any' ? 'any' : 'match';
	const requestedPage = Number(url.searchParams.get('page'));
	const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
	return { query, syllables, vowel, tone, ...findRhymes(query, { syllables, vowel, tone }, page) };
};
