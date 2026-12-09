import { mkdirSync, writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE: string =
  "Let holders earn one streak freeze back with seven straight check-ins, so a single missed day pauses their streak instead of ending it and they return tomorrow instead of quitting.";

function main(): void {
  const baseDir: string = fileURLToPath(new URL(".", import.meta.url));
  const outputDirEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  const outputDir: string =
    outputDirEnv === undefined || outputDirEnv === ""
      ? "/output"
      : isAbsolute(outputDirEnv)
        ? outputDirEnv
        : join(baseDir, outputDirEnv);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), SENTENCE + "\n", "utf8");
}

main();
