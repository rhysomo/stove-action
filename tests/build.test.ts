import { describe, expect, it } from 'vitest';
import { uploadedBuildUrl } from '../src/build.js';

const url =
  'https://studio.onstove.com/en/d034dfd-6a7621c7_group/projects/3089-d034dfd-6a762252_pjt/products/105465/build/6b2a57a50b793a5dab84799efc310e846e2c3515';

describe('uploadedBuildUrl', () => {
  it('joins the URL the CLI wraps at 80 columns', () => {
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

  it('reads a URL printed on one line', () => {
    const output = `[INFO] Please visit here to check your new game build:\n${url}\n[INFO] End STOVE Uploader.\n`;

    expect(uploadedBuildUrl(output)).toBe(url);
  });

  it('reports absence when the CLI printed no build URL', () => {
    expect(uploadedBuildUrl('[ERROR] Login failed.')).toBeNull();
    expect(
      uploadedBuildUrl('Please visit here to check your new game build:\nhttps://studio.onstove.com/en/'),
    ).toBeNull();
  });
});
