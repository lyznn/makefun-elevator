import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const line = 'Sorry, I stopped between floors to process my feelings about carrying your groceries and your life choices in silence.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

try {
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
  console.log(line);
} catch (error) {
  console.error(`Could not write elevator excuse: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
}
