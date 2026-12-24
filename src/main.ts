import * as core from '@actions/core';
import * as exec from '@actions/exec';
import { mkdtemp, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { uploadedBuildUrl } from './build.js';
import { cleanup, workDirectoryState } from './cleanup.js';
import { prepareCli } from './cli.js';
import { runConfig, type Upload } from './config.js';
import { uploadExclusions } from './exclusions.js';

async function main(): Promise<void> {
  const upload: Upload = {
    gameId: core.getInput('game-id', { required: true }),
    sourcePath: resolve(core.getInput('source-path', { required: true })),
    description: core.getInput('description', { required: true }),
    userId: core.getInput('user-id', { required: true }),
    password: core.getInput('password', { required: true, trimWhitespace: false }),
    callerDetail: core.getInput('caller-detail', { required: true, trimWhitespace: false }),
  };

  core.setSecret(upload.userId);
  core.setSecret(upload.password);
  core.setSecret(upload.callerDetail);

  if (upload.description.length > 60) {
    throw new Error(`description must be at most 60 characters; got ${upload.description.length}.`);
  }

  const source = await stat(upload.sourcePath).catch(() => null);
  if (!source?.isDirectory()) {
    throw new Error(`source-path is not a directory: ${upload.sourcePath}`);
  }

  const workDirectory = await mkdtemp(join(process.env.RUNNER_TEMP ?? tmpdir(), 'stove-upload-'));

  try {
    core.saveState(workDirectoryState, workDirectory);

    const executable = await core.group('Prepare STOVE Uploader CLI', () => prepareCli(workDirectory));

    const config = join(workDirectory, 'run-config.yaml');
    const exclusions = await uploadExclusions(upload.sourcePath);
    await writeFile(config, runConfig(upload, exclusions), { encoding: 'utf8', mode: 0o600 });

    const { exitCode, stdout } = await exec.getExecOutput(executable, ['-c', config], { ignoreReturnCode: true });
    if (exitCode !== 0) throw new Error(`STOVE Uploader CLI exited with code ${exitCode}.`);

    const buildUrl = uploadedBuildUrl(stdout);
    if (!buildUrl) core.warning('The STOVE Uploader CLI succeeded, but its output did not include the build URL.');

    core.setOutput('build-url', buildUrl ?? '');
  } finally {
    await cleanup(workDirectory);
  }
}

main().catch((error: unknown) => core.setFailed(error instanceof Error ? error : String(error)));
