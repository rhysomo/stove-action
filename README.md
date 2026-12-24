# STOVE Upload

공식 [STOVE Uploader CLI](https://studiodocs.onstove.com/build-management/uploader-cli)를 사용하여 게임 빌드를 STOVE Studio에 업로드합니다.

## 사용법

```yaml
deploy-stove:
  runs-on: ubuntu-latest
  outputs:
    build-url: ${{ steps.upload.outputs.build-url }}
  steps:
    - uses: actions/download-artifact@v8
      with:
        name: Game-Windows
        path: build

    - uses: rhysomo/stove-action@v1
      id: upload
      with:
        game-id: ${{ vars.STOVE_GAME_ID }}
        source-path: build
        description: ${{ github.ref_name }}
        user-id: ${{ secrets.STOVE_USER_ID }}
        password: ${{ secrets.STOVE_PASSWORD }}
        caller-detail: ${{ secrets.STOVE_CALLER_DETAIL }}
```

## 입력값

| 이름            | 설명                                               |
| --------------- | -------------------------------------------------- |
| `game-id`       | 필수. 업로드 대상 게임의 STOVE 게임 ID             |
| `source-path`   | 필수. 업로드할 빌드 디렉터리 경로                  |
| `description`   | 필수. STOVE Studio에 표시할 빌드 설명 (1~60자)     |
| `user-id`       | 필수. STOVE 계정 이메일                            |
| `password`      | 필수. STOVE 계정 비밀번호                          |
| `caller-detail` | 필수. STOVE 지원팀에서 발급받은 `caller-detail` 키 |

업로드 시 원본 디렉터리를 변경하지 않고, 공식 CLI의 `excluded_setting`을 통해 아래 항목을 제외합니다.

- Steam 런타임 파일: `steam_api.dll`, `steam_api64.dll`, `Steamworks.NET.txt`, `steam_appid.txt`
- 디버그 심볼: `*.pdb`
- Unity 디버그·백업 디렉터리: `*_BurstDebugInformation_DoNotShip`, `*_BackUpThisFolder_ButDontShipItWithYourGame`

재시도와 진행률 표시는 공식 CLI의 기본 동작을 따릅니다.

## 출력값

| 이름             | 설명                                                                        |
| ---------------- | --------------------------------------------------------------------------- |
| `build-url`      | 업로드된 빌드의 STOVE Studio 관리 페이지 URL. 출력에서 찾지 못하면 빈 값    |
| `build-id`       | 업로드된 빌드의 ID. `build-url`의 마지막 경로 구간이며, URL이 없으면 빈 값  |
| `build-short-id` | `build-id`의 앞 8자. 빌드마다 달라지는 부분으로, 빌드를 짧게 표기할 때 사용 |

CLI 표준 출력에서 빌드 URL을 파싱합니다. 출력 형식 변경 등으로 URL을 추출하지 못하면 경고만 기록하며, 업로드 성공 여부는 CLI 종료 코드로 판정합니다.

## 요구 사항 및 동작

- Windows 및 Linux x64 러너만 지원합니다(STOVE Uploader CLI 배포 대상). Linux 버전의 공식 지원 환경은 Debian 12이며 `ubuntu-latest`에서도 동작합니다.
- `caller-detail` 키는 STOVE 지원팀(`store.support@smilegate.com`)을 통해 발급받습니다.
- 대상 게임으로 권한이 제한된 전용 STOVE 팀 계정 사용을 권장합니다.
- CLI 바이너리와 인증 정보가 포함된 설정 파일은 `RUNNER_TEMP` 하위 임시 디렉터리에 생성되며, 업로드 종료 시와 잡 종료 단계(`runs.post`)에서 모두 삭제됩니다.
- 업로드된 빌드는 STOVE Studio 빌드 목록에 등록되며, 라이브 반영은 [STOVE Studio](https://studio.onstove.com) 웹 콘솔에서 수행합니다.
- 빌드 내부 파일명에는 한글, 공백, 특수문자를 사용할 수 없습니다.
- `DRMChecker.dll`, `combinedata_manifest` 등 STOVE 예약 파일명은 클린 빌드에 포함할 수 없습니다.

## 라이선스

[MIT](LICENSE)
