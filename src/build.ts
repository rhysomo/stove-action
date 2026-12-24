import { stripVTControlCharacters } from 'node:util';

/**
 * CLI 표준 출력에서 업로드된 빌드의 STOVE Studio 관리 페이지 URL을 추출한다.
 *
 * - CLI가 80컬럼 기준으로 줄바꿈하고 GitHub Actions 환경에서 ANSI 제어 시퀀스를 포함하므로,
 *   제어 문자를 제거하고 줄을 이어 붙인 뒤 파싱한다.
 * - URL을 찾지 못하면 null을 반환한다. 업로드 성공 여부는 CLI 종료 코드로 판정한다.
 */
export function uploadedBuildUrl(output: string): string | null {
  const plain = stripVTControlCharacters(output);
  const announced = plain.lastIndexOf(announcement);
  if (announced < 0) return null;

  const unwrapped = plain.slice(announced + announcement.length).replace(/\s+/g, '');
  return buildUrl.exec(unwrapped)?.[0] ?? null;
}

/** 빌드 URL의 마지막 경로 구간인 빌드 ID를 반환한다. */
export function buildId(url: string): string {
  return url.slice(url.lastIndexOf('/') + 1);
}

const announcement = 'Please visit here to check your new game build:';

// 빌드 ID는 40자리 16진수이며, 개행 제거 시 후속 로그가 바로 이어지므로 길이로 경계를 제한한다.
const buildUrl = /https:\/\/studio\.onstove\.com\/[^\s]*?\/build\/[0-9a-f]{40}/;
