# 기여 안내

STOVE Upload는 TypeScript 기반 GitHub Action입니다. `main` 브랜치는 보호되어 있으므로 모든 변경 사항은 Pull Request를 통해 반영합니다.

## Pull Request

- `main` 브랜치를 대상으로 Pull Request를 생성합니다. `Check`와 `Title` 검사가 통과하고 `main`과 최신 상태가 맞춰지면 병합할 수 있습니다.
- Pull Request는 squash merge로 병합합니다. 병합 시 기본 제안 커밋 제목(`<PR 제목> (#N)`)을 유지하며, 이 제목이 `main` 커밋 메시지와 변경 내역 항목으로 기록됩니다.
- 브랜치 내부 커밋 형식은 자유이며 최종적으로는 Pull Request 제목만 남습니다.
- 액션은 `src/`를 ncc로 번들링한 `dist/`에서 실행됩니다. `dist/`는 PR에 커밋할 필요가 없으며 릴리스 PR에서 소스 기준으로 자동 재빌드됩니다.

## Pull Request 제목

제목은 [Conventional Commits](https://www.conventionalcommits.org/) 형식을 따르며 제목부는 한국어 명사형(`type: 제목` 또는 `type(scope): 제목`)으로 작성합니다. 형식 검증은 `Title` 검사가 수행합니다.

릴리스 버전은 PR 제목 타입으로 결정됩니다. `fix`는 패치, `feat`는 마이너, `!`(예: `feat!:`)는 메이저 버전을 증가시킵니다.

## 호환성을 깨는 변경

호환성을 깨는 변경은 제목에 `!`를 표기합니다. `Check` 워크플로는 `action.yml`에 [Action Semver Checks](https://github.com/insd47/action-semver-checks)를 실행하며, 기준 브랜치 대비 호환성 파손이 감지되었는데 제목에 `!`가 없으면 실패합니다.

> 이 검사는 `action.yml`에 선언된 입력, 출력, 런타임만 비교합니다. 메타데이터 변경 없이 동작이 달라지는 경우 직접 `!`를 표기합니다.

## 릴리스

릴리스는 `.github/workflows/release.yml`의 [Release Please](https://github.com/googleapis/release-please)로 자동화되어 있습니다.

1. 릴리스 대상 PR(`feat`, `fix` 등)이 병합되면 Release Please가 다음 버전과 변경 내역을 포함한 릴리스 PR(`chore: release vX.Y.Z`)을 생성하거나 갱신합니다.
2. `main`에 푸시될 때마다 열린 릴리스 PR에 `main`을 병합하고, `Bundle` 잡이 `dist/`를 빌드하여 변경분이 있을 때만 커밋합니다.
3. 릴리스 PR을 병합하면 `vX.Y.Z` 태그와 GitHub 릴리스가 생성되고 메이저 태그(`v1` 등)가 해당 릴리스로 갱신됩니다.

버전을 수동으로 변경하거나 이미 릴리스된 변경 내역 섹션을 수정하지 않습니다.

> `main`의 `dist/`는 최신 소스가 아니라 마지막 릴리스 시점의 번들입니다. 워크플로에서는 `@main` 대신 `@v1` 같은 릴리스 태그를 참조합니다.

릴리스 PR 생성과 번들 푸시에는 `RELEASE_PLEASE_TOKEN` 시크릿(이 저장소의 Contents, Pull requests 읽기·쓰기 권한을 가진 fine-grained personal access token)을 사용합니다. 기본 `GITHUB_TOKEN`으로 생성된 PR과 커밋은 워크플로 검사를 트리거하지 않기 때문입니다. 토큰이 만료되면 `Release PR`과 `Bundle` 잡이 실패하므로 만료 전에 갱신합니다.

## 로컬 검사

```sh
pnpm install
pnpm check
pnpm build
```

## 스타일

- 문서, `action.yml` 설명, 코드 주석, PR 제목은 한국어로 작성합니다. 런타임 오류·경고 메시지, 테스트 설명, 워크플로 이름은 영어로 작성합니다.
- 순수 로직은 단위 테스트가 있는 별도 모듈로 분리하고, `src/main.ts`는 입력 파싱, 모듈 호출, 출력 기록만 담당합니다.
