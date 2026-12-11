import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveDshHome } from '@deepseek-ai/dsh-home-paths';

const PKG_ROOT = dirname(fileURLToPath(import.meta.url));
const SRC_PET = join(PKG_ROOT, 'pet');
const PET_ID = "gpt";
const PKG_VERSION = "0.1.0";

export const name = "dsh-pet-gpt-v1-preview";

function syncPackToDshHome(log) {
  const petRoot = join(resolveDshHome(), 'dsh-pet', 'pet');
  mkdirSync(petRoot, { recursive: true });

  const versionMarker = join(petRoot, `.${name}.version`);
  const installedVersion = existsSync(versionMarker)
    ? readFileSync(versionMarker, 'utf8').trim()
    : '';
  const needsSync = installedVersion !== PKG_VERSION;

  const dstAnimDir = join(petRoot, `${PET_ID}-animation`);
  const srcAnimDir = join(SRC_PET, `${PET_ID}-animation`);
  mkdirSync(dstAnimDir, { recursive: true });

  if (needsSync || readdirSync(dstAnimDir).length === 0) {
    const srcFiles = new Set(readdirSync(srcAnimDir).filter((f) => f.endsWith('.webm')));
    for (const existing of readdirSync(dstAnimDir)) {
      if (existing.endsWith('.webm') && !srcFiles.has(existing)) {
        rmSync(join(dstAnimDir, existing), { force: true });
      }
    }
    for (const file of srcFiles) {
      copyFileSync(join(srcAnimDir, file), join(dstAnimDir, file));
    }
  }

  for (const suffix of ['avatar.png', 'character.png']) {
    const srcImg = join(SRC_PET, `${PET_ID}-${suffix}`);
    const dstImg = join(petRoot, `${PET_ID}-${suffix}`);
    if (existsSync(srcImg) && (needsSync || !existsSync(dstImg))) {
      copyFileSync(srcImg, dstImg);
    }
  }

  mkdirSync(join(petRoot, `${PET_ID}-memes`), { recursive: true });

  const srcCfg = join(SRC_PET, `${PET_ID}-config.jsonc`);
  const dstCfg = join(petRoot, `${PET_ID}-config.jsonc`);
  if (existsSync(srcCfg)) {
    if (!existsSync(dstCfg)) {
      copyFileSync(srcCfg, dstCfg);
    } else if (needsSync) {
      copyFileSync(dstCfg, join(petRoot, `${PET_ID}-config.prev.jsonc`));
      copyFileSync(srcCfg, dstCfg);
    }
  }

  if (needsSync) {
    writeFileSync(versionMarker, `${PKG_VERSION}\n`, 'utf8');
    log(`[${name}] synced ${PET_ID} pack v${PKG_VERSION} -> ${petRoot}`);
  }
}

export function apply(ctx) {
  const log = (msg) => {
    if (typeof ctx?.logger?.info === 'function') {
      ctx.logger.info(msg);
    } else {
      console.log(msg);
    }
  };
  try {
    syncPackToDshHome(log);
  } catch (err) {
    if (typeof ctx?.logger?.warn === 'function') {
      ctx.logger.warn(`[${name}] pack sync failed: ${err?.message || err}`);
    } else {
      console.warn(`[${name}] pack sync failed:`, err);
    }
  }
}
