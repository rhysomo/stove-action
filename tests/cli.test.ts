import { describe, expect, it } from 'vitest';
import { cliDistribution } from '../src/cli.js';

describe('cliDistribution', () => {
  it('returns the CLI archive and executable for supported x64 platforms', () => {
    expect(cliDistribution('win32', 'x64')).toEqual({
      archive: 'STOVEUploaderCLI.zip',
      executable: 'STOVEUploaderCLI.exe',
    });

    expect(cliDistribution('linux', 'x64')).toEqual({
      archive: 'STOVEUploaderCLI_Linux.tar.gz',
      executable: 'STOVEUploaderCLI',
    });
  });

  it('throws for unsupported platforms and architectures', () => {
    expect(() => cliDistribution('darwin', 'arm64')).toThrow('darwin-arm64');
    expect(() => cliDistribution('linux', 'arm64')).toThrow('linux-arm64');
  });
});
