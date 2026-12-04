# Thai rhyme lookup

The public tool is `/tools/rhymes`, listed in the tools catalog. Labels and
messages are Thai. Matching compares the final pronounced syllable's vowel and
coda, rather than spelling suffixes. “จำนวนพยางค์” compares whole-word syllable
counts; “รูปวรรณยุกต์” compares written marks on the final syllable, not phonetic
tones. The short/long option collapses vowel length and the glottal stop of short
open syllables. Other codas must still match. Results exclude the input word.

`src/lib/server/data/thai-rhymes.json` contains tuples of dictionary word,
pronounced syllable count, final vowel, final coda, and final written tone marks.
It is derived only from `src/lib/utils/dict.ts` using TLTK 1.11's `g2p`.
TLTK is a build-time tool, not shipped as a runtime dependency. Its documentation:
https://pypi.org/project/tltk/ and https://github.com/wirote/tltk .
The PyThaiNLP documentation also describes this phonetic engine:
https://pythainlp.org/docs/5.3.8/api/transliterate.html .

Regenerate in a Python environment with `tltk==1.11` installed:

```sh
python scripts/build-thai-rhymes.py
```

Pronunciation is automatic and selects one reading; heteronyms and unusual
borrowings can have other readings. Entries with unusable transcriptions are
omitted rather than matched using invented phonetics. Unknown inputs receive a
user-facing dictionary-not-found message. Review generator counts and run
`src/lib/server/thai-rhymes.test.ts` after regeneration. All dictionary data stays
on the server; each response contains at most 100 words.
