import * as toolCache from '@actions/tool-cache';
import { chmod, readdir } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * 공식 STOVE Uploader CLI를 다운로드하여 실행 파일 경로를 반환한다.
 *
 * Windows 바이너리는 실행 시 자동 업데이트되므로 러너 캐시를 사용하지 않는다.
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

/** 러너 플랫폼에 대응하는 CLI 배포본 정보를 반환한다. (Windows/Linux x64만 지원) */
export function cliDistribution(platform: NodeJS.Platform, architecture: string): CliDistribution {
  const distribution = architecture === 'x64' ? distributions[platform] : undefined;

  if (!distribution) {
    throw new Error(
      `Unsupported runner platform ${platform}-${architecture}; STOVE Uploader CLI supports Windows and Linux x64 only.`,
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
  archive: string;
  executable: string;
}
