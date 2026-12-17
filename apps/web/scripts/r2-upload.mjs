#!/usr/bin/env node
/**
 * Upload media to the Cloudflare R2 bucket.
 *
 *   npm run media:upload                 # uploads public/assets -> assets/...
 *   npm run media:upload -- --dry-run    # list what would be uploaded
 *   npm run media:upload -- --force      # re-upload even if size matches
 *   npm run media:upload -- path/to/dir  # upload another folder (keys keep
 *                                          the path relative to /public)
 *
 * Needs these variables (in .env.local or the shell):
 *   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
 */

import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import mime from "mime-types";

const root = process.cwd();
const publicDir = path.join(root, "public");

// Minimal .env.local / .env loader so the script works without extra deps.
for (const file of [".env.local", ".env"]) {
  const p = path.join(root, file);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const force = args.includes("--force");
const target = args.find((a) => !a.startsWith("--")) ?? "public/assets";
const sourceDir = path.resolve(root, target);

const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
const BUCKET = process.env.R2_BUCKET || "alterera";

if (!dryRun && (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY)) {
  console.error(
    "Missing R2 credentials. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY in .env.local"
  );
  process.exit(1);
}

if (!sourceDir.startsWith(publicDir)) {
  console.error("Source folder must be inside /public so keys match site paths.");
  process.exit(1);
}

const client = new S3Client({
  region: "auto",
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID ?? "",
    secretAccessKey: R2_SECRET_ACCESS_KEY ?? "",
  },
});

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (!entry.name.startsWith(".")) yield full;
  }
}

async function remoteSize(key) {
  try {
    const head = await client.send(
      new HeadObjectCommand({ Bucket: BUCKET, Key: key })
    );
    return head.ContentLength ?? -1;
  } catch {
    return -1;
  }
}

let uploaded = 0;
let skipped = 0;

for await (const file of walk(sourceDir)) {
  const key = path.relative(publicDir, file).split(path.sep).join("/");
  const { size } = await stat(file);
  const type = mime.lookup(file) || "application/octet-stream";

  if (dryRun) {
    console.log(`would upload  ${key}  (${(size / 1024).toFixed(0)} KB, ${type})`);
    continue;
  }

  if (!force && (await remoteSize(key)) === size) {
    skipped++;
    continue;
  }

  await client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: await readFile(file),
      ContentType: type,
      // Files are referenced by name; rename a file when you change it.
      CacheControl: "public, max-age=31536000, immutable",
    })
  );
  uploaded++;
  console.log(`uploaded  ${key}`);
}

if (!dryRun) {
  console.log(`\nDone. ${uploaded} uploaded, ${skipped} already up to date (bucket: ${BUCKET}).`);
}
