import { mkdirSync, writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE: string =
  "Let holders earn one streak freeze back with seven straight check-ins, so a single missed day pauses their streak instead of ending it and they return tomorrow instead of quitting.";

function validateSentence(sentence: string): void {
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("Invalid sentence: must be a single line.");
  }
  if (sentence.length > 240) {
    throw new Error(
      `Invalid sentence: must be at most 240 characters, got ${sentence.length}.`,
    );
  }
  if (sentence.length === 0) {
    throw new Error("Invalid sentence: must not be empty.");
  }
}

function main(): void {
  validateSentence(SENTENCE);

  const baseDir: string = fileURLToPath(new URL(".", import.meta.url));
  const outputDirEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  // Treat an empty MAKEFUN_OUTPUT_DIR the same as unset: fall back to /output.
  const outputDir: string =
    !outputDirEnv
      ? "/output"
      : isAbsolute(outputDirEnv)
        ? outputDirEnv
        : join(baseDir, outputDirEnv);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), SENTENCE + "\n", "utf8");
}

main();
