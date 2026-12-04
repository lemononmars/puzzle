import readings from './data/thai-rhymes.json';

type Reading = [word: string, syllables: number, vowel: string, coda: string, marks: string];
export type RhymeOptions = {
	syllables: 'match' | 'any';
	vowel: 'match' | 'both';
	tone: 'match' | 'any';
};
const entries = readings as Reading[];
const byWord = new Map(entries.map((entry) => [entry[0], entry]));
const PAGE_SIZE = 100;
const vowelFamily = (vowel: string) => vowel.replace(/(.)\1+/g, '$1');

export function findRhymes(query: string, options: RhymeOptions, requestedPage = 1) {
	const source = byWord.get(query);
	const matches = source
		? entries.filter((entry) => {
				if (entry[0] === query) return false;
				if (options.syllables === 'match' && entry[1] !== source[1]) return false;
				if (options.tone === 'match' && entry[4] !== source[4]) return false;
				if (options.vowel === 'match') return entry[2] === source[2] && entry[3] === source[3];
				return (
					vowelFamily(entry[2]) === vowelFamily(source[2]) &&
					entry[3].replace(/\?/g, '') === source[3].replace(/\?/g, '')
				);
			})
		: [];
	matches.sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0], 'th'));
	const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
	const page = Math.min(pages, Math.max(1, requestedPage));
	return {
		found: !!source,
		total: matches.length,
		page,
		pages,
		words: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((entry) => entry[0])
	};
}
