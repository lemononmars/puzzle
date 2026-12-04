"""Generate sound metadata for the project's dictionary; no Python at runtime.

Install tltk==1.11 in the build environment. TLTK's g2p supplies syllable
boundaries, vowel length and pronounced codas; spelling supplies tone marks.
See docs/thai-rhymes.md for provenance and regeneration.
"""
import json
import re
from pathlib import Path
import tltk

# TLTK iterates more patterns than Python's regex cache holds. Compiling those
# same patterns once preserves their order and semantics without cache churn.
patterns = [
    (re.compile(pattern), values,
     any(token in pattern for token in ('^', r'\A', r'\b', r'\B', '(?<=', '(?<!')))
    for pattern, values in tltk.nlp.PRON.items()
]

ROOT = Path(__file__).resolve().parents[1]
words = re.findall(r"'([^']+)'", (ROOT / 'src/lib/utils/dict.ts').read_text(encoding='utf-8'))
target = ROOT / 'src/lib/server/data/thai-rhymes.json'
target.parent.mkdir(parents=True, exist_ok=True)
entries = []
skipped = []
for word in sorted(set(words)):
    if not re.fullmatch('[ก-๎]+', word):
        continue
    try:
        # Keep exactly the patterns that can match one of the suffixes examined
        # by sylparse. Direct compiled matches avoid thousands of cache lookups.
        normalized = tltk.nlp.preprocess(word)
        tltk.nlp.PRON = {
            pattern: values for pattern, values, context in patterns
            if (any(pattern.match(normalized[i:]) for i in range(len(normalized)))
                if context else pattern.search(normalized) is not None)
        }
        result = tltk.nlp.g2p(word)
        chunks = re.findall(r'([^<>]+)<tr/>([^<>]+)', result)
        sounds = [s for _, phon in chunks for s in re.split(r"[|~'^]", phon) if s]
        last = sounds[-1]
        match = re.fullmatch(r'[^aeiouUxO@]*([aeiouUxO@]+)([^0-4]*)([0-4])', last)
        if not match or any(not re.search('[0-4]$', sound) for sound in sounds):
            skipped.append(word)
            continue
        vowel, coda, _ = match.groups()
        # Short open vowels carry a glottal stop; short/long matching can
        # disregard that stop, but must retain all other pronounced codas.
        final_spelling = re.split(r"[|~'^]", chunks[-1][0].strip('|'))[-1]
        marks = ''.join(re.findall('[่้๊๋]', final_spelling))
        entries.append([word, len(sounds), vowel, coda, marks])
    except (IndexError, ValueError, KeyError):
        skipped.append(word)
    if len(entries) % 2000 == 0:
        print(f'{len(entries)} indexed', flush=True)
target.write_text(json.dumps(entries, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
print(f'{len(entries)} indexed; {len(skipped)} without usable readings', flush=True)
print('Unindexed examples:', ', '.join(skipped[:20]), flush=True)
