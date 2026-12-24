# 기여 안내

STOVE Upload는 TypeScript로 작성한 GitHub Action입니다. `main`은 보호되어 있으므로 모든 변경은 Pull Request를 거칩니다.

## Pull Request

- `main`을 대상으로 Pull Request를 열어 주세요. `Check`와 `Title`이 통과하고 브랜치가 `main`의 최신 상태이면 병합할 수 있습니다.
- Pull Request는 squash로 병합합니다. 병합할 때 제안되는 커밋 제목(`<PR 제목> (#N)`)을 그대로 두세요. 이 제목이 `main`의 커밋이 되고 변경 내역의 항목이 됩니다.
- 브랜치 안의 커밋은 자유롭게 작성합니다. 남는 것은 Pull Request 제목뿐입니다.
- 액션은 `src/`를 ncc로 번들한 `dist/`에서 실행됩니다. `dist/`는 커밋하지 않아도 됩니다. 무엇이 커밋되어 있든 릴리스 PR이 소스에서 다시 빌드합니다.

## Pull Request 제목

제목은 [Conventional Commits](https://www.conventionalcommits.org/) 형식을 따르며, 제목 부분은 한국어 명사형으로 씁니다: `type: 제목` 또는 `type(scope): 제목`. `Title` 검사가 이 형식을 확인합니다.

릴리스 버전은 PR 제목으로 정해집니다. `fix`는 패치, `feat`은 마이너, `!`(예: `feat!:`)는 메이저 버전을 올립니다.

## 호환성을 깨는 변경

호환성을 깨는 변경은 제목에 `!`로 표시합니다. `Check`는 `action.yml`에 [Action Semver Checks](https://github.com/insd47/action-semver-checks)를 실행하며, 기준 브랜치와 호환되지 않는데 제목에 `!`가 없으면 실패합니다.

> 이 검사는 `action.yml`에 선언된 입력, 출력, 런타임만 확인합니다. 선언은 그대로인데 동작이 달라진 변경은 찾지 못하므로, 그런 변경은 직접 `!`로 표시해 주세요.

## 릴리스

릴리스는 `.github/workflows/release.yml`의 [Release Please](https://github.com/googleapis/release-please)가 자동으로 처리합니다.

1. 릴리스 대상인 PR(`feat`, `fix` 등)이 병합되면 Release Please가 다음 버전과 변경 내역을 담은 릴리스 PR(`chore: release vX.Y.Z`)을 열거나 갱신합니다.
2. `main`에 푸시될 때마다 열려 있는 릴리스 PR에 `main`을 병합하므로, 릴리스 PR은 뒤처지지 않습니다. 이어서 릴리스 PR의 `Bundle` 검사가 `dist/`를 빌드하고, 커밋된 번들이 최신이 아니면 PR에 커밋합니다.
3. 릴리스 PR을 병합하면 `vX.Y.Z` 태그와 GitHub 릴리스가 만들어지고, 메이저 태그(`v1` 등)가 그 릴리스를 가리키도록 옮겨집니다.

버전을 직접 올리거나 이미 릴리스된 변경 내역을 고치지 마세요.

> `main`의 `dist/`는 현재 소스가 아니라 마지막 릴리스의 번들입니다. `@main`이 아니라 `@v1` 같은 릴리스 태그를 사용해 주세요.

릴리스 PR의 생성과 번들 푸시에는 `RELEASE_PLEASE_TOKEN` 시크릿을 사용합니다. 이 저장소의 Contents와 Pull requests에 읽기·쓰기 권한을 가진 fine-grained personal access token입니다. 기본 `GITHUB_TOKEN`으로 만든 PR과 커밋에는 워크플로 검사가 실행되지 않기 때문입니다. 토큰이 만료되면 `Release PR`과 `Bundle` 잡이 실패하므로, 만료 전에 갱신해 주세요.

## 로컬 검사

```sh
pnpm install
pnpm check
pnpm build
```

## 스타일

- 문서, 주석, PR 제목은 한국어로 씁니다. `action.yml`, 오류 메시지, 워크플로의 이름은 영어로 씁니다.
- 순수한 로직은 단위 시험이 있는 별도 모듈에 둡니다. `src/main.ts`는 입력을 읽고, 모듈을 호출하고, 출력을 쓰는 일만 합니다.
