# dsh-pet-gpt-v1-preview 🐾

<p align="center">
  <img alt="version" src="https://img.shields.io/badge/version-v0.1.0--preview-9333ea">
  <img alt="animations" src="https://img.shields.io/badge/animations-29%20VP9--Alpha-a855f7">
  <img alt="status" src="https://img.shields.io/badge/status-%E5%88%9D%E7%89%88%E9%A2%84%E8%A7%88%E4%B8%8E%E5%BE%85%E9%87%8D%E5%88%B6-f59e0b">
  <img alt="code license" src="https://img.shields.io/badge/code-MIT-blue">
  <img alt="asset license" src="https://img.shields.io/badge/assets-CC%20BY--NC--SA%204.0-orange">
  <a href="https://github.com/PC2005-cloud/dsh-pet"><img alt="powered by dsh-pet" src="https://img.shields.io/badge/for-PC2005--cloud%2Fdsh--pet-4C8DF6"></a>
</p>

基于 [**`PC2005-cloud/dsh-pet`**](https://github.com/PC2005-cloud/dsh-pet) 的 **`GPT`（银白发傲娇龙娘）桌面宠物扩展包——v1 初版预览版（29 组透明动画）**。

---

## 版本状态与重制说明

> ⚠️ **版本说明（`v0.1.0-preview`）**：本版本是最早产出的 29 组基础预览版（2.5~3 头身比例，含部分早期 5 秒及发光/全息特效动作），现作为初代原型留档供体验；后续计划按新版 **1.8 头身比例 + `--duration 10` 十秒沙盒原住民标准**彻底重制迭代。如需更成熟稳定的纯极简手感，可优先体验同系列 [**`dsh-pet-gemini-v3`**](https://github.com/thiuain/dsh-pet-gemini-v3)。

| 版本 | 状态 | 说明 |
| --- | --- | --- |
| **`v0.1.0-preview`（当前）** | ✅ 初版可玩 | 共 29 组完整状态（待机/转身/斜向跑飞/摸头挥手投喂/悬空/撞墙/6档余额/6档工作状态/3段睡姿/2款咖啡摸鱼/召唤退场），已去除菜单数字尾标并默认落位屏幕左上角 |
| `v2.0`（规划中） | 🔜 计划重制 | 按 1.8 头身与 10 秒零光效极简标准重做 |

---

## 快速安装

> **前置要求**：需先安装 [**`PC2005-cloud/dsh-pet`**](https://github.com/PC2005-cloud/dsh-pet)。

### 方式一：作为 DSH 插件一键安装（推荐）

```bash
# 1. 若尚未安装主引擎 dsh-pet：
dsh plugin --profile web add dsh-pet

# 2. 安装本扩展包（GitHub 安装或显式指定 npm 版本）：
dsh plugin --profile web add github:thiuain/dsh-pet-gpt-v1-preview
```

桌面端将 `--profile web` 改为 `--profile desktop`。安装后**重启 DSH** 生效。

> - 若使用 npm 安装发布未满 24 小时的版本，请显式指定版本号（如 `dsh plugin --profile web add dsh-pet-gpt-v1-preview@0.1.0`），避免 pnpm 跳过 24 小时内新发布的版本；也可从 GitHub Releases 下载 `.tgz` 本地安装。
> - **跨平台格式说明**：本包内置 `640×360` VP9-Alpha `.webm` 透明动画，原生支持 Windows / Linux 与 Chromium / Electron；macOS Safari/WebKit 如需 HEVC `.mov` 可按上游 `dsh-pet` 指南另行转码。

### 方式二：手动放入 `pet/` 目录

将 `pet/` 内的 `gpt-config.jsonc`、`gpt-animation/`（29 个 `.webm`）、`gpt-avatar.png`、`gpt-character.png` 与空目录 `gpt-memes/` 复制到 `$DSH_HOME/dsh-pet/pet/`。

---

## 运行效果

在 DeepSeek Harness Web 界面中与 `DeepSeek` 大肥鱼及 `Gemini` 同屏运行的效果：

<p>
  <img src="screenshots/running-1.png" width="380" alt="GPT 与 DeepSeek 大肥鱼、Gemini 三宠同屏亮相" title="GPT 与 DeepSeek 大肥鱼、Gemini 三宠同屏亮相">
  <img src="screenshots/running-2.png" width="380" alt="GPT 桌宠露脸与「日常」无尾标动作菜单实拍" title="GPT 桌宠露脸与「日常」无尾标动作菜单实拍">
</p>

---

## 效果预览

全部动画（`640×360` VP9-alpha 为插件实际播放资源；以下 GIF 为 `220px` 宽 `12fps` 透明预览图）：

**待机 / 转向**

<p>
  <img src="preview/daiji-huxi-xiuxian.gif" width="160" alt="待机-呼吸休闲" title="待机-呼吸休闲">
  <img src="preview/yidong-yuandi-zhuanshen.gif" width="160" alt="移动-原地转身" title="移动-原地转身">
</p>

**移动与飞行**

<p>
  <img src="preview/yidong-xie-xiaopao.gif" width="160" alt="移动-斜向呆萌小跑" title="移动-斜向呆萌小跑">
  <img src="preview/yidong-xie-feixing.gif" width="160" alt="移动-斜向振翅飞行" title="移动-斜向振翅飞行">
</p>

**日常与摸鱼**

<p>
  <img src="preview/moyu-rekafei.gif" width="160" alt="摸鱼-热咖啡提神" title="摸鱼-热咖啡提神">
  <img src="preview/moyu-bingmeishi.gif" width="160" alt="摸鱼-冰美式提神" title="摸鱼-冰美式提神">
  <img src="preview/xitong-zhaohuan-chuchang.gif" width="160" alt="系统-召唤出场" title="系统-召唤出场">
  <img src="preview/xitong-tuichang-yincang.gif" width="160" alt="系统-退场隐藏" title="系统-退场隐藏">
</p>

**点击回应与互动**

<p>
  <img src="preview/dianji-motou-kaixin.gif" width="160" alt="点击-摸头开心" title="点击-摸头开心">
  <img src="preview/dianji-yuanqi-huishou.gif" width="160" alt="点击-元气挥手" title="点击-元气挥手">
  <img src="preview/hudong-aojiao-touwei.gif" width="160" alt="互动-傲娇投喂" title="互动-傲娇投喂">
</p>

**拖拽 / 碰撞**

<p>
  <img src="preview/wuli-xuankong-xunhuan.gif" width="160" alt="物理-全程悬空循环" title="物理-全程悬空循环">
  <img src="preview/wuli-zhuangqiang-xuanyun.gif" width="160" alt="物理-撞墙眩晕扶额" title="物理-撞墙眩晕扶额">
</p>

**余额事件**（按额度满溢 → 告急 → 空空）

<p>
  <img src="preview/yue-qiandai-manyi.gif" width="160" alt="余额-钱袋满溢" title="余额-钱袋满溢">
  <img src="preview/yue-jindai-dingdang.gif" width="160" alt="余额-金袋叮当" title="余额-金袋叮当">
  <img src="preview/yue-qiandai-ruchang.gif" width="160" alt="余额-钱袋如常" title="余额-钱袋如常">
  <img src="preview/yue-shujin-zhoumei.gif" width="160" alt="余额-数金皱眉" title="余额-数金皱眉">
  <img src="preview/yue-daikong-ruxi.gif" width="160" alt="余额-袋空如洗" title="余额-袋空如洗">
  <img src="preview/yue-fenwen-busheng.gif" width="160" alt="余额-分文不剩" title="余额-分文不剩">
</p>

**碎碎念说话**

<p>
  <img src="preview/hudong-suisuinian.gif" width="160" alt="互动-碎碎念说话" title="互动-碎碎念说话">
</p>

**工作状态**（思考 / 忙碌 / 整理 / 等待 / 完工 / 报错）

<p>
  <img src="preview/gongzuo-shendu-sikao.gif" width="160" alt="工作-深度思考" title="工作-深度思考">
  <img src="preview/gongzuo-quanxi-daima.gif" width="160" alt="工作-全息敲代码" title="工作-全息敲代码">
  <img src="preview/gongzuo-baoxiong-shenshi.gif" width="160" alt="工作-抱胸审视" title="工作-抱胸审视">
  <img src="preview/gongzuo-dengdai-queren.gif" width="160" alt="工作-等待确认" title="工作-等待确认">
  <img src="preview/gongzuo-wangong-xiangzhi.gif" width="160" alt="工作-完工打响指" title="工作-完工打响指">
  <img src="preview/xitong-baocuo-fanzao.gif" width="160" alt="系统-报错烦躁" title="系统-报错烦躁">
</p>

**睡觉**（开始 → 循环 → 起来）

<p>
  <img src="preview/shuijiao-kaishi.gif" width="160" alt="睡觉-开始" title="睡觉-开始">
  <img src="preview/shuijiao-xunhuan.gif" width="160" alt="睡觉-循环" title="睡觉-循环">
  <img src="preview/shuijiao-qilai.gif" width="160" alt="睡觉-起来" title="睡觉-起来">
</p>

> 注：动画为透明背景；GIF 预览中透明部分显示为页面底色，实际 `.webm` 播放为真透明。

---

## 许可、署名与免责

- **脚本与插件代码许可**：[MIT License](LICENSE)
- **动画与图像素材许可**：[CC BY-NC-SA 4.0](LICENSE-ASSETS)（署名 · **严格禁止商用** · 相同方式共享）
- **上游致谢（必须保留）**：[**`PC2005-cloud/dsh-pet`**](https://github.com/PC2005-cloud/dsh-pet)（代码 MIT）；本包未夹带上游任何大肥鱼角色素材
- **形象出处与设定参考**：主设参考 B 站 [@ZipZipPipe（胖次狐）](https://space.bilibili.com/4168597) 与 [`lmy414/ai-chan-sheets`](https://github.com/lmy414/ai-chan-sheets)；详尽来源登记见 [ATTRIBUTIONS.md](ATTRIBUTIONS.md)
- **商标免责**：`GPT` 商标归 OpenAI 所有；本项目为独立非官方非商业粉丝二创作品
- **下架联系**：若原作者或权利方认为有内容不妥，请提 Issue，我们将第一时间移除
