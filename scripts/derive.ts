// Writes reviewable derived files from the canonical data. Run: npm run derive
// These files are outputs for human review. The site recomputes them at build time,
// and tests/derived.test.ts fails if the committed copy drifts from the code.
import { writeFileSync } from 'node:fs';
import { buildNmReview, buildStatusMap } from '../src/lib/review';

const out = (name: string, v: unknown) =>
  writeFileSync(new URL(`../data/derived/${name}`, import.meta.url), JSON.stringify(v, null, 2) + '\n');

out('nm_connection_review.json', buildNmReview());
out('line_item_status_map.json', buildStatusMap());
console.log('Wrote data/derived/nm_connection_review.json and line_item_status_map.json');
