// Pitch a Game in One Line entry: writes the chosen one-line game pitch to
// /output/entry.txt. The pitch names the game and its hook in one line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const pitch = 'Borrowed Body: possess guards to escape your cell, but every guard you leave remembers your face and starts hunting you.';

const out = '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, pitch);
