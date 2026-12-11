# Dual-Track Licensing Notice / 双轨开源许可说明

This repository (`dsh-pet-gpt-v1-preview`) by **thiuain** uses a **dual-track licensing model** separating software code from visual, audio, and character persona assets.

本仓库（`dsh-pet-gpt-v1-preview`）由 **thiuain** 创作与维护，采用**代码与素材分离的双轨许可机制**：

---

## 1. Code & Engineering Configuration — MIT License (`LICENSE`)

The root [`LICENSE`](LICENSE) (MIT License) applies **ONLY** to the plugin loader code, packaging metadata, and documentation listed below:

根目录 [`LICENSE`](LICENSE)（MIT 协议）**仅适用于**以下插件同步代码、打包配置与项目文档：

- `index.js`
- `cordis.patch.yml`
- `package.json`
- `screenshots.json`
- `awesome-dsh-plugin.example.yml`
- `.gitignore`
- `README.md`, `LICENSING.md`, `ATTRIBUTIONS.md`

---

## 2. Explicit Exclusion for Visual & Character Assets / 反向排除声明

**IMPORTANT / 重要声明**：

The MIT License in [`LICENSE`](LICENSE) **DOES NOT APPLY** to any animation, image, audio, or character persona/dialogue assets under `pet/`, `preview/`, `assets/`, or `screenshots/` (including but not limited to `.webm`, `.mov`, `.gif`, `.png`, `.webp`, `.jpg`, `.mp3`, `.wav`, `.ogg`, and character prompt/dialogue strings embedded inside `pet/gpt-config.jsonc`).

根目录 [`LICENSE`](LICENSE) 中的 **MIT 协议绝对不适用于** `pet/`、`preview/`、`assets/` 与 `screenshots/` 目录下的任何动画、图像、音频及角色人设/台词资产（包括但不限于 `.webm`、`.mov`、`.gif`、`.png`、`.webp`、`.jpg`、`.mp3`、`.wav`、`.ogg` 以及嵌入在 `pet/gpt-config.jsonc` 中的角色提示词与台词文案）。

All such excluded assets are governed strictly by [`LICENSE-ASSETS`](LICENSE-ASSETS) (**CC BY-NC-SA 4.0 — Non-Commercial ONLY**) and the attribution terms in [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md).

上述被排除在 MIT 之外的全部资产均严格受 [`LICENSE-ASSETS`](LICENSE-ASSETS)（**CC BY-NC-SA 4.0 · 严禁商用**）及 [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md) 中的署名条款约束。
