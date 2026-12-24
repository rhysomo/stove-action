# 에이전트 지침

변경하기 전에 다음 문서를 읽어 주세요.

- [README.md](README.md): 액션이 하는 일과 워크플로에서 쓰는 방법
- [CONTRIBUTING.md](CONTRIBUTING.md): Pull Request, 제목 형식, 호환성을 깨는 변경, 릴리스, 로컬 검사

추가 규칙:

- 브랜치에서 작업하고 Pull Request를 엽니다. `main`에 푸시하거나, Pull Request를 병합하거나, 태그를 옮기지 않습니다. 병합은 소유자에게 맡깁니다.
- 버전을 올리거나 이미 릴리스된 변경 내역을 고치지 않습니다. 둘 다 릴리스 PR이 처리합니다. 릴리스 PR이 `dist/`도 다시 빌드하므로, `dist/`는 커밋에 넣지 않습니다.
- 브랜치의 커밋 메시지와 Pull Request 제목은 한국어로, `type: 제목` 형식에 명사형 제목으로 씁니다. Pull Request 제목은 `main`의 squash 커밋이 되고 변경 내역의 항목이 됩니다.
- Pull Request를 열거나 갱신하기 전에 CONTRIBUTING.md의 로컬 검사를 실행합니다.
