import { stripVTControlCharacters } from 'node:util';

/**
 * CLI의 출력에서 업로드한 빌드의 STOVE Studio 관리 페이지 주소를 찾습니다.
 *
 * - CLI가 결과를 알려 주는 공식 경로는 성공 메시지 뒤에 출력하는 이 주소뿐입니다.
 * - CLI는 출력을 80자 폭으로 접으므로, 주소가 여러 줄로 나뉘어도 이어 붙여 읽습니다.
 * - GitHub Actions에서는 CLI가 출력에 색을 입히므로, 제어 문자를 걷어낸 뒤에 읽습니다.
 * - 찾지 못하면 null입니다. 업로드의 성공 여부는 종료 코드로 판단합니다.
 */
export function uploadedBuildUrl(output: string): string | null {
  const plain = stripVTControlCharacters(output);
  const announced = plain.lastIndexOf(announcement);
  if (announced < 0) return null;

  const unwrapped = plain.slice(announced + announcement.length).replace(/\s+/g, '');
  return buildUrl.exec(unwrapped)?.[0] ?? null;
}

const announcement = 'Please visit here to check your new game build:';

// 빌드 ID는 16진수 40자이며, 줄을 이어 붙이면 바로 뒤에 다음 로그가 붙으므로 길이로 끝을 정합니다.
const buildUrl = /https:\/\/studio\.onstove\.com\/[^\s]*?\/build\/[0-9a-f]{40}/;
