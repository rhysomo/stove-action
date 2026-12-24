# 에이전트 지침

변경 전 아래 문서를 확인합니다.

- [README.md](README.md): 액션 동작 및 워크플로 사용법
- [CONTRIBUTING.md](CONTRIBUTING.md): Pull Request, 제목 규칙, 호환성 검사, 릴리스, 로컬 검사

작업 규칙:

- 별도 브랜치에서 작업하고 Pull Request를 생성합니다. `main` 직접 푸시, Pull Request 병합, 태그 이동은 수행하지 않으며 병합은 저장소 소유자가 진행합니다.
- 버전 수정 및 릴리스된 변경 내역 편집은 수행하지 않습니다. 두 항목과 `dist/` 번들 갱신은 릴리스 PR에서 자동 처리하므로 `dist/`는 커밋하지 않습니다.
- 브랜치 커밋 메시지와 Pull Request 제목은 한국어 `type: 제목` 형식(명사형)으로 작성합니다. Pull Request 제목은 `main`의 squash 커밋과 변경 내역 항목으로 사용됩니다.
- Pull Request 생성 또는 갱신 전 `CONTRIBUTING.md`의 로컬 검사를 실행합니다.
