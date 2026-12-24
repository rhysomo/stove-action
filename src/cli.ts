import * as toolCache from '@actions/tool-cache';
import { chmod, readdir } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * 공식 STOVE Uploader CLI를 내려받아 실행 파일의 경로를 돌려줍니다.
 *
 * - Windows판이 실행마다 스스로 갱신하므로, 러너에 캐시하지 않고 매번 최신 배포본을 받습니다.
 */
export async function prepareCli(directory: string): Promise<string> {
  const { archive, executable } = cliDistribution(process.platform, process.arch);

  const downloaded = await toolCache.downloadTool(`${downloads}/${archive}`, join(directory, archive));
  const extracted = archive.endsWith('.zip')
    ? await toolCache.extractZip(downloaded, join(directory, 'cli'))
    : await toolCache.extractTar(downloaded, join(directory, 'cli'));

  const entries = await readdir(extracted, { withFileTypes: true, recursive: true });
  const entry = entries.find((candidate) => candidate.isFile() && candidate.name === executable);
  if (!entry) throw new Error(`${executable} was not found in ${archive}.`);

  const path = join(entry.parentPath, entry.name);
  if (process.platform !== 'win32') await chmod(path, 0o755);

  return path;
}

/** 러너의 플랫폼에 맞는 CLI 배포본을 고릅니다. STOVE는 Windows와 Linux의 x64용만 배포합니다. */
export function cliDistribution(platform: NodeJS.Platform, architecture: string): CliDistribution {
  const distribution = architecture === 'x64' ? distributions[platform] : undefined;

  if (!distribution) {
    throw new Error(
      `The STOVE Uploader CLI is not available for ${platform}-${architecture}; use a Windows or Linux x64 runner.`,
    );
  }

  return distribution;
}

const downloads = 'https://dl-uploader.onstove.com/tools/UploadTool';

const distributions: Partial<Record<NodeJS.Platform, CliDistribution>> = {
  win32: { archive: 'STOVEUploaderCLI.zip', executable: 'STOVEUploaderCLI.exe' },
  linux: { archive: 'STOVEUploaderCLI_Linux.tar.gz', executable: 'STOVEUploaderCLI' },
};

export interface CliDistribution {
  /** 배포 서버의 압축 파일 이름 */
  archive: string;
  /** 압축 안의 실행 파일 이름 */
  executable: string;
}
