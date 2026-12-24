/** CLI 설정을 YAML과 호환되는 JSON으로 직렬화합니다. 값의 이스케이프를 JSON에 맡기기 위해서입니다. */
export function runConfig(upload: Upload, exclusions: UploadExclusions): string {
  return JSON.stringify(
    {
      build_info: {
        game_id: upload.gameId,
        source: upload.sourcePath,
        description: upload.description,
      },
      credential: {
        user_id: upload.userId,
        password: upload.password,
        caller_detail: upload.callerDetail,
      },
      excluded_setting: {
        excluded_file_list: exclusions.fileNames,
        excluded_extension_list: exclusions.extensions,
        excluded_directory_list: exclusions.directoryNames,
      },
    },
    null,
    2,
  );
}

export interface Upload {
  gameId: string;
  sourcePath: string;
  description: string;
  userId: string;
  password: string;
  callerDetail: string;
}

export interface UploadExclusions {
  fileNames: string[];
  extensions: string[];
  directoryNames: string[];
}
