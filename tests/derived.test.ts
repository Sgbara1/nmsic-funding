import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { buildNmReview, buildStatusMap } from '../src/lib/review';

const read = (n: string) => JSON.parse(readFileSync(new URL(`../data/derived/${n}`, import.meta.url), 'utf8'));

describe('committed derived files match the code that generates them', () => {
  it('nm_connection_review.json', () => {
    expect(read('nm_connection_review.json')).toEqual(JSON.parse(JSON.stringify(buildNmReview())));
  });
  it('line_item_status_map.json', () => {
    expect(read('line_item_status_map.json')).toEqual(JSON.parse(JSON.stringify(buildStatusMap())));
  });
});
