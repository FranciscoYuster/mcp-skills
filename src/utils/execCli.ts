
import { exec } from "child_process";
import util from "util";

const execAsync = util.promisify(exec);

/**
 * Executes a CLI command and returns stdout.
 * Throws an error with stderr if the command fails.
 * Default timeout increased to 60s to handle larger operations.
 */
export async function execCli(command: string, timeoutMs = 60000): Promise<string> {
  try {
    const { stdout } = await execAsync(command, { timeout: timeoutMs });
    return stdout;
  } catch (err: any) {
    throw new Error(err.stderr || err.message);
  }
}
