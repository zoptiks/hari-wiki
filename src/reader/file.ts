import { strFromU8, unzipSync } from "fflate";

import { parseStrict } from "./json.ts";
import { sha256 } from "./read.ts";

const MAX_BYTES = 250 * 1024 * 1024;
const MAX_FILES = 2_000;
const tooLarge = () => new Error("This file is larger than a reader should open.");

export interface OpenedFile {
  record: unknown;
  /** Fingerprints of the files packed beside the record that match their name. */
  attachments: Set<string>;
  isPacked: boolean;
}

/** Opens a .hari or a .hari.zip. */
export async function openFile(
  bytes: Uint8Array<ArrayBuffer>,
): Promise<OpenedFile> {
  if (bytes.length > MAX_BYTES) throw tooLarge();
  const isPacked = bytes[0] === 0x50 && bytes[1] === 0x4b;
  let text: Uint8Array = bytes;
  const attachments = new Set<string>();
  if (isPacked) {
    let total = 0;
    const seen = new Set<string>();
    const files = unzipSync(bytes, {
      filter: ({ name, originalSize }) => {
        if (!/^(mimetype|record\.hari|attachments\/[0-9a-f]{64})$/.test(name)) {
          return false;
        }
        total += originalSize;
        if (seen.has(name)) throw new Error("This ZIP holds the same file twice.");
        seen.add(name);
        if (total > MAX_BYTES || seen.size > MAX_FILES) throw tooLarge();
        return true;
      },
    });
    const record = files["record.hari"];
    const type = files.mimetype && strFromU8(files.mimetype);
    if (!record || type !== "application/vnd.zoptiks.hari+zip") {
      throw new Error("This ZIP isn't a .hari.zip.");
    }
    text = record;
    for (const [name, file] of Object.entries(files)) {
      const digest = name.replace("attachments/", "");
      if (digest !== name && (await sha256(new Uint8Array(file))) === digest) {
        attachments.add(digest);
      }
    }
  }
  let record: unknown;
  try {
    record = parseStrict(new TextDecoder("utf-8", { fatal: true }).decode(text));
  } catch (error) {
    const why = error instanceof Error ? ` ${error.message}.` : "";
    throw new Error(`This isn't readable JSON.${why}`);
  }
  return { record, attachments, isPacked };
}
