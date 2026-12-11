import { createHash } from 'node:crypto';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveDshHome } from '@deepseek-ai/dsh-home-paths';

const PKG_ROOT = dirname(fileURLToPath(import.meta.url));
const SRC_PET = join(PKG_ROOT, 'pet');
const PET_ID = 'gpt';

function readPkgMeta() {
  const pkgPath = join(PKG_ROOT, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  return {
    name: String(pkg.name || `dsh-pet-${PET_ID}`),
    version: String(pkg.version || '0.0.0'),
  };
}

const PKG_META = readPkgMeta();
export const name = PKG_META.name;
const PKG_VERSION = PKG_META.version;

function sha256File(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

function writeAtomicBuffer(destPath, content) {
  const tmpPath = `${destPath}.tmp-${process.pid}-${Date.now()}`;
  try {
    writeFileSync(tmpPath, content);
    renameSync(tmpPath, destPath);
  } catch (err) {
    rmSync(tmpPath, { force: true });
    throw err;
  }
}

function copyAtomic(srcPath, destPath) {
  const tmpPath = `${destPath}.tmp-${process.pid}-${Date.now()}`;
  try {
    copyFileSync(srcPath, tmpPath);
    renameSync(tmpPath, destPath);
  } catch (err) {
    rmSync(tmpPath, { force: true });
    throw err;
  }
}

function readManifest(manifestPath) {
  if (!existsSync(manifestPath)) return null;
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, 'utf8'));
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      version: typeof parsed.version === 'string' ? parsed.version : '',
      managedWebms: Array.isArray(parsed.managedWebms) ? parsed.managedWebms : [],
      managedMovs: Array.isArray(parsed.managedMovs) ? parsed.managedMovs : [],
      configSha256: typeof parsed.configSha256 === 'string' ? parsed.configSha256 : '',
    };
  } catch {
    return null;
  }
}

function listExtFiles(dirPath, ext) {
  if (!existsSync(dirPath)) return [];
  return readdirSync(dirPath, { withFileTypes: true })
    .filter((ent) => ent.isFile() && ent.name.toLowerCase().endsWith(ext))
    .map((ent) => ent.name)
    .sort();
}

function syncPackToDshHome(log) {
  const srcAnimDir = join(SRC_PET, `${PET_ID}-animation`);
  const srcWebms = listExtFiles(srcAnimDir, '.webm');
  const srcMovDir = join(srcAnimDir, 'mov');
  const srcMovs = listExtFiles(srcMovDir, '.mov');
  const srcCfg = join(SRC_PET, `${PET_ID}-config.jsonc`);

  if (srcWebms.length === 0 || !existsSync(srcCfg)) {
    const err = new Error('Pack source assets incomplete');
    err.code = 'ERR_PACK_INCOMPLETE';
    throw err;
  }

  const petRoot = join(resolveDshHome(), 'dsh-pet', 'pet');
  mkdirSync(petRoot, { recursive: true });

  const manifestPath = join(petRoot, `.${name}.manifest.json`);
  const legacyVersionMarker = join(petRoot, `.${name}.version`);
  const prevManifest = readManifest(manifestPath);
  const versionChanged = (prevManifest?.version || '') !== PKG_VERSION;

  const dstAnimDir = join(petRoot, `${PET_ID}-animation`);
  mkdirSync(dstAnimDir, { recursive: true });

  const srcWebmSet = new Set(srcWebms);
  let changedCount = 0;

  if (prevManifest && versionChanged) {
    for (const oldFile of prevManifest.managedWebms) {
      if (!srcWebmSet.has(oldFile)) {
        const target = join(dstAnimDir, oldFile);
        if (existsSync(target)) {
          rmSync(target, { force: true });
          changedCount += 1;
        }
      }
    }
  }

  for (const file of srcWebms) {
    const srcFile = join(srcAnimDir, file);
    const dstFile = join(dstAnimDir, file);
    if (versionChanged || !existsSync(dstFile)) {
      copyAtomic(srcFile, dstFile);
      changedCount += 1;
    }
  }

  const dstMovDir = join(dstAnimDir, 'mov');
  const srcMovSet = new Set(srcMovs);
  if (prevManifest && versionChanged) {
    for (const oldMov of prevManifest.managedMovs) {
      if (!srcMovSet.has(oldMov)) {
        const target = join(dstMovDir, oldMov);
        if (existsSync(target)) {
          rmSync(target, { force: true });
          changedCount += 1;
        }
      }
    }
  }
  if (srcMovs.length > 0) {
    mkdirSync(dstMovDir, { recursive: true });
    for (const mov of srcMovs) {
      const srcFile = join(srcMovDir, mov);
      const dstFile = join(dstMovDir, mov);
      if (versionChanged || !existsSync(dstFile)) {
        copyAtomic(srcFile, dstFile);
        changedCount += 1;
      }
    }
  }

  for (const suffix of ['avatar.png', 'character.png']) {
    const srcImg = join(SRC_PET, `${PET_ID}-${suffix}`);
    const dstImg = join(petRoot, `${PET_ID}-${suffix}`);
    if (existsSync(srcImg) && (versionChanged || !existsSync(dstImg))) {
      copyAtomic(srcImg, dstImg);
      changedCount += 1;
    }
  }

  mkdirSync(join(petRoot, `${PET_ID}-memes`), { recursive: true });

  const srcCfgSha = sha256File(srcCfg);
  const dstCfg = join(petRoot, `${PET_ID}-config.jsonc`);
  const defaultRefCfg = join(petRoot, `${PET_ID}-config.default.jsonc`);
  let preservedCustomConfig = false;

  if (!existsSync(dstCfg)) {
    copyAtomic(srcCfg, dstCfg);
    changedCount += 1;
  } else {
    const curDstSha = sha256File(dstCfg);
    if (curDstSha !== srcCfgSha) {
      const unmodifiedFromManaged = Boolean(
        prevManifest?.configSha256 && curDstSha === prevManifest.configSha256
      );
      if (unmodifiedFromManaged) {
        copyAtomic(srcCfg, dstCfg);
        changedCount += 1;
      } else if (versionChanged || !existsSync(defaultRefCfg)) {
        copyAtomic(srcCfg, defaultRefCfg);
        preservedCustomConfig = true;
      }
    }
  }

  for (const file of srcWebms) {
    if (!existsSync(join(dstAnimDir, file))) {
      const err = new Error('Animation sync verification failed');
      err.code = 'ERR_SYNC_VERIFY';
      throw err;
    }
  }
  if (!existsSync(dstCfg)) {
    const err = new Error('Config sync verification failed');
    err.code = 'ERR_SYNC_VERIFY';
    throw err;
  }

  const nextManifest = {
    version: PKG_VERSION,
    managedWebms: srcWebms,
    managedMovs: srcMovs,
    configSha256: srcCfgSha,
  };
  const nextJson = `${JSON.stringify(nextManifest, null, 2)}\n`;
  if (versionChanged || !prevManifest || changedCount > 0) {
    writeAtomicBuffer(manifestPath, Buffer.from(nextJson, 'utf8'));
    rmSync(legacyVersionMarker, { force: true });
    const note = preservedCustomConfig
      ? ` (kept custom ${PET_ID}-config.jsonc; saved ${PET_ID}-config.default.jsonc)`
      : '';
    log(`[${name}] synced ${PET_ID} pack v${PKG_VERSION} -> $DSH_HOME/dsh-pet/pet${note}`);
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
    const code = err?.code || 'ERR_SYNC';
    const msg = `[${name}] pack sync failed (${code})`;
    if (typeof ctx?.logger?.warn === 'function') {
      ctx.logger.warn(msg);
    } else {
      console.warn(msg);
    }
  }
}
