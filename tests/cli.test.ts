import { describe, expect, it } from 'vitest';
import { cliDistribution } from '../src/cli.js';

describe('cliDistribution', () => {
  it('selects the distribution STOVE publishes for the runner platform', () => {
    expect(cliDistribution('win32', 'x64')).toEqual({
      archive: 'STOVEUploaderCLI.zip',
      executable: 'STOVEUploaderCLI.exe',
    });

    expect(cliDistribution('linux', 'x64')).toEqual({
      archive: 'STOVEUploaderCLI_Linux.tar.gz',
      executable: 'STOVEUploaderCLI',
    });
  });

  it('rejects platforms STOVE does not publish a CLI for', () => {
    expect(() => cliDistribution('darwin', 'arm64')).toThrow('darwin-arm64');
    expect(() => cliDistribution('linux', 'arm64')).toThrow('linux-arm64');
  });
});
