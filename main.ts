// Pitch a Game in One Line entry: writes the chosen one-line game pitch to
// /output/entry.txt. The pitch names the game and its hook in one line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const pitch = 'Borrowed Body: possess the guard with the key, unlock your cell, then give his body back before he wakes up.';

const out = '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, pitch);
