import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

function validatedLine(): Buffer {
  const bytes = readFileSync(new URL("./line.txt", import.meta.url));
  // Keep a decoded BOM visible so the forbidden-character check can reject it.
  const decoded = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  if (!decoded.endsWith("\n") || decoded.slice(0, -1).includes("\n")) {
    throw new Error("line.txt must have exactly one final LF and no other LF");
  }

  const sentence = decoded.slice(0, -1);
  if (sentence.trim().length === 0) {
    throw new Error("line.txt must contain a nonempty joke, not only whitespace");
  }
  if (/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}]/u.test(sentence)) {
    throw new Error("line.txt must not contain control, format, or line-separator characters");
  }
  if (sentence !== sentence.trim()) {
    throw new Error("line.txt must not have leading or trailing sentence whitespace");
  }
  const characters = Array.from(decoded).length;
  if (characters > 140) {
    throw new Error(`line.txt has ${characters} characters including LF; the maximum is 140`);
  }
  return bytes;
}

try {
  const bytes = validatedLine();
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDirectory !== undefined) {
    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory");
    }
    const destination = join(outputDirectory, "entry.txt");
    writeFileSync(destination, bytes, { mode: 0o644 });
    // Creation mode alone cannot override a restrictive umask or an existing mode.
    chmodSync(destination, 0o644);
  }
  process.stdout.write(bytes);
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Entry error: ${detail}\n`);
  process.exitCode = 1;
}
