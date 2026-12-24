import { describe, expect, it } from 'vitest';
import { buildId, uploadedBuildUrl } from '../src/build.js';

const url =
  'https://studio.onstove.com/en/d034dfd-6a7621c7_group/projects/3089-d034dfd-6a762252_pjt/products/105465/build/6b2a57a50b793a5dab84799efc310e846e2c3515';

describe('uploadedBuildUrl', () => {
  it('extracts a URL wrapped across 80-column lines', () => {
    const output = [
      '2026-12-22 10:58:12,412 [INFO] Uploading new build for `GM-2AF6-6A762252_IND`  ',
      'finished successfully.                                                         ',
      '2026-12-22 10:58:12,414 [INFO] Please visit here to check your new game build: ',
      'https://studio.onstove.com/en/d034dfd-6a7621c7_group/projects/3089-d034dfd-6a76',
      '2252_pjt/products/105465/build/6b2a57a50b793a5dab84799efc310e846e2c3515        ',
      '2026-12-22 10:58:12,512 [INFO] End STOVE Uploader.                             ',
      '2026-12-22 10:58:12,695 [INFO] STOVE Uploader CLI Core result: SUCCESS (exit   ',
    ].join('\r\n');

    expect(uploadedBuildUrl(output)).toBe(url);
  });

  it('strips ANSI control sequences before extracting the URL', () => {
    const output = [
      '\x1b[?25h\x1b[1;36m2026\x1b[0m-\x1b[1;36m12\x1b[0m-\x1b[1;36m24\x1b[0m \x1b[1;92m11:11:20\x1b[0m,\x1b[1;36m981\x1b[0m \x1b[1m[\x1b[0mINFO\x1b[1m]\x1b[0m Uploading new build for `GM-2AF6-6A762252_IND`   ',
      'finished successfully.                                                          ',
      '\x1b[1;36m2026\x1b[0m-\x1b[1;36m12\x1b[0m-\x1b[1;36m24\x1b[0m \x1b[1;92m11:11:20\x1b[0m,\x1b[1;36m982\x1b[0m \x1b[1m[\x1b[0mINFO\x1b[1m]\x1b[0m Please visit here to check your new game build:  ',
      '\x1b[4;94mhttps://studio.onstove.com/en/d034dfd-6a7621c7_group/projects/3089-d034dfd-6a762\x1b[0m',
      '\x1b[4;94m252_pjt/products/105465/build/6b2cfdd00b793a5dab84799efc310e846e2c3515\x1b[0m          ',
      '\x1b[1;36m2026\x1b[0m-\x1b[1;36m12\x1b[0m-\x1b[1;36m24\x1b[0m \x1b[1;92m11:11:20\x1b[0m,\x1b[1;36m998\x1b[0m \x1b[1m[\x1b[0mINFO\x1b[1m]\x1b[0m End STOVE Uploader.                              ',
    ].join('\n');

    expect(uploadedBuildUrl(output)).toBe(
      'https://studio.onstove.com/en/d034dfd-6a7621c7_group/projects/3089-d034dfd-6a762252_pjt/products/105465/build/6b2cfdd00b793a5dab84799efc310e846e2c3515',
    );
  });

  it('extracts a single-line URL', () => {
    const output = `[INFO] Please visit here to check your new game build:\n${url}\n[INFO] End STOVE Uploader.\n`;

    expect(uploadedBuildUrl(output)).toBe(url);
  });

  it('returns null when stdout contains no valid build URL', () => {
    expect(uploadedBuildUrl('[ERROR] Login failed.')).toBeNull();
    expect(
      uploadedBuildUrl('Please visit here to check your new game build:\nhttps://studio.onstove.com/en/'),
    ).toBeNull();
  });
});

describe('buildId', () => {
  it('takes the last segment of the build URL', () => {
    expect(buildId(url)).toBe('6b2a57a50b793a5dab84799efc310e846e2c3515');
  });
});
