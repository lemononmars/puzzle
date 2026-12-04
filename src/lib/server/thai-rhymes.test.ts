import { describe, expect, it } from 'vitest';
import { findRhymes, type RhymeOptions } from './thai-rhymes';

const options: RhymeOptions = { syllables: 'match', vowel: 'match', tone: 'match' };
const words = (query: string, changes: Partial<RhymeOptions> = {}) =>
	findRhymes(query, { ...options, ...changes }).words;

describe('Thai dictionary rhymes', () => {
	it('matches final sounds rather than written final consonants', () => {
		expect(words('อากาศ', { syllables: 'any', tone: 'any' })).toContain('บาท');
		expect(words('รัก')).toContain('พัก');
		expect(words('รัก')).not.toContain('รัก');
		expect(words('รัก')).not.toContain('รัง');
	});
	it('keeps vowel length unless short and long are requested together', () => {
		expect(words('รัก')).not.toContain('มาก');
		expect(words('รัก', { vowel: 'both' })).toContain('มาก');
	});
	it('compares whole-word syllable counts', () => {
		expect(words('ความรัก')).not.toContain('พัก');
		expect(words('ความรัก', { syllables: 'any' })).toContain('พัก');
	});
	it('compares written tone marks independently of rhyme sounds', () => {
		expect(words('บ้าน')).not.toContain('งาน');
		expect(words('บ้าน', { tone: 'any' })).toContain('งาน');
	});
	it('handles empty or unknown input and bounds result pages', () => {
		expect(findRhymes('', options)).toMatchObject({ found: false, total: 0, words: [] });
		expect(findRhymes('not-thai', options).found).toBe(false);
		const result = findRhymes('กา', { syllables: 'any', vowel: 'match', tone: 'any' }, 999999);
		expect(result.page).toBe(result.pages);
		expect(result.words.length).toBeLessThanOrEqual(100);
	});
});
