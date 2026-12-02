// Pitch a Game in One Line entry: writes the chosen one-line game pitch to
// /output/entry.txt. The pitch names the game and its hook in one line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const pitch = 'Borrowed Body: possess guards to escape your cell, but every body you return remembers what you did in it.';

const out = '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, pitch);
