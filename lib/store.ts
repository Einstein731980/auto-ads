// Minimal key/value store. Uses a private Vercel Blob store when
// BLOB_READ_WRITE_TOKEN is set, otherwise a local folder (dev only).
// Every record is encrypted with AES-GCM using AUTH_SECRET before it is written.
import { createHash, createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
const LOCAL_DIR = path.join(process.cwd(), ".data");

function key(): Buffer {
  const secret = process.env.AUTH_SECRET || "dev-secret-change-me";
  return createHash("sha256").update(secret).digest();
}

function encrypt(plain: string): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key(), iv);
  const enc = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), enc]).toString("base64");
}

function decrypt(b64: string): string {
  const buf = Buffer.from(b64, "base64");
  const d = createDecipheriv("aes-256-gcm", key(), buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString("utf8");
}

export async function readJSON<T>(pathname: string): Promise<T | null> {
  let raw: string | null = null;
  if (useBlob) {
    const { get } = await import("@vercel/blob");
    const res = await get(pathname, { access: "private", useCache: false }).catch(() => null);
    if (!res || res.statusCode !== 200) return null;
    raw = await new Response(res.stream).text();
  } else {
    raw = await fs.readFile(path.join(LOCAL_DIR, pathname), "utf8").catch(() => null);
  }
  if (!raw) return null;
  return JSON.parse(decrypt(raw)) as T;
}

export async function writeJSON(pathname: string, value: unknown): Promise<void> {
  const body = encrypt(JSON.stringify(value));
  if (useBlob) {
    const { put } = await import("@vercel/blob");
    await put(pathname, body, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "text/plain",
    });
  } else {
    const file = path.join(LOCAL_DIR, pathname);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, body);
  }
}
