import { readFile } from 'node:fs/promises';
import { inspectInventory, previewTests } from '../utils/inventory.js';

const [, , command, source] = process.argv;
if (!['inventory', 'preview'].includes(command)) throw new Error('Expected inventory or preview');
const input = JSON.parse(await readFile(source, 'utf8'));
const catalog = await inspectInventory(input.root);
const result = command === 'inventory' ? catalog : previewTests(catalog, input);
process.stdout.write(JSON.stringify(result, null, 2) + '\n');
