import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0], value = readFileSync('/input/' + file);
for (let i = 0; i < value.length; i += 1)
    if (((value[i] | 32) - 97) >>> 0 < 26) value[i] ^= 32;
writeFileSync('/output/' + file.slice(0, -2) + 'out', value);