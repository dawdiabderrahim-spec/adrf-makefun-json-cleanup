const { writeFileSync } = require('node:fs');
const { join } = require('node:path');

const source = `const { readFileSync } = require('node:fs');

const firstById = new Map();
for (const record of JSON.parse(readFileSync(0, 'utf8'))) {
  const { id } = record;
  if (!firstById.has(id)) firstById.set(id, record);
}

const result = Array.from(firstById.values());
result.sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(result));
`.replace(/\r\n/g, "\n");

if (source.length > 1000) throw new Error("Entry exceeds 1000 characters");

writeFileSync(join(process.argv[2] ?? '/output', 'entry.txt'), source);

