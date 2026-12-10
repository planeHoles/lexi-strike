# 词击 Lexi Strike

> 右侧栏里的雅思 / 托业词汇射击游戏。读中文提示，锁定对应的英文单词、短语或句子，在它坠入大气层之前把它打下来。

![标题页](docs/preview-title.png)

![出题](docs/preview-play.png)

![命中](docs/preview-hit.png)

一个 DSH（DeepSeek Harness）侧边栏插件：装好之后，右侧边栏多一个标签页，点开即玩，不需要切窗口。

## 1.1.0 更新

- **真实考试词库**：10,035 个词，按 COCA 词频排序（雅思 4,010 / 托业 1,229 / 交集 577），带音标、词性、中文释义、词形变化、英文释义和 3,579 条英中对照例句。
- **答错强化**：误击后提示卡上出现 **拆解这个词**，打开 Word Lab 强化卡——释义与用法、词形变化、经典例句、词频百分位，以及一个拼写重拼小游戏；拼完给掌握度 +1。

## 安装

要求：DSH 0.2.x，界面带**右侧边栏**（`@deepseek-ai/dsh-web-app` 自带），有 `git`。

```bash
# 1. 装进你的 profile（profile 名默认是 web，按需替换）
dsh plugin --profile web add github:planeHoles/lexi-strike

# 2. 重启 dsh，然后刷新浏览器页面
```

```jsonc
// 3. 确认 profile 的 package.json 里有这一项（通常第 1 步会自动写入；没有就手加，保持 UTF-8 无 BOM）
//    Windows: %USERPROFILE%\.dsh\profiles\web\package.json
//    macOS/Linux: ~/.dsh/profiles/web/package.json
"dsh": { "profile": { "bundles": [
  "@deepseek-ai/dsh-base",
  "@deepseek-ai/dsh-web-app",
  "@local/lexi-strike"
] } }
```

4. 打开右侧边栏 → 点顶部 `+`（新标签页）→ 选 **词击 Lexi Strike**。

已在全新的空 profile 上实测：装完启动，侧栏入口出现，游戏可正常进入。

- 卸载：从 `dsh.profile.bundles` 删掉 `"@local/lexi-strike"`，再 `dsh plugin --profile web remove @local/lexi-strike`。
- 更新：重跑一次 `dsh plugin --profile web add github:planeHoles/lexi-strike`，重启并刷新。
- 更多细节（本地开发、常见问题、BOM 报错等）见 **[INSTALL.md](INSTALL.md)**。

## 玩法

| 操作 | 说明 |
| --- | --- |
| 移动鼠标 | 瞄准，战机跟着转 |
| 点击 | 射击光标下的目标 |
| 打字 | 按正确英文的首字母锁定目标，输入完整拼写直接击发（拼写命中 ×1.4 分） |
| `1` | 冰冻：暂停所有目标的下坠与倒计时 |
| `2` / `Tab` | 扫描：清除干扰项，只留下正确目标 |
| `Esc` | 取消锁定；无锁定时暂停 |
| `Backspace` | 取消当前锁定 |

打错会让护盾 −1，护盾归零本局结束。连续命中累加连击倍率，快速命中还有「完美」加分。

## 答错会触发「词卡强化」

误击或漏网之后，提示卡上会出现 **拆解这个词**：点开是一张 Word Lab 强化卡，战场同时冻结。

![Word Lab 强化卡](docs/preview-lab.png)

- **释义与用法**：英文释义；没有英文释义的词，按词性给一条用法提示（介词怎么接、动词要注意什么），外加考试归属（IELTS / TOEIC）
- **词形变化**：过去式、过去分词、现在分词、复数、比较级等，点一下朗读；还有同根词
- **经典例句**：Tatoeba 英中对照例句，命中词高亮，可朗读
- **拼写重拼**：把打散的字母按顺序点回来——点对推进、点错抖动提示；拼完整张卡会闪出「强化完成」，并给该词 **掌握度 +1**（计入间隔复习，也是错题本里 `1/2` 的那一步）
- 词频条：显示该词在 COCA 语料里的排名和百分位（`#180 前 1.8%`），条越长词越常用

进度、掌握度、错题本都会随即更新；`Esc` 或 **回到战场** 随时关闭，继续打。

![拼完这张卡](docs/preview-spell.png)

## 题库与进度

- **10,035 个真实考试词条**，按 COCA 词频从高到低排序：雅思词表 4,010 个、托业词表（TSL）1,229 个，两者交集 577 个；另有 67 条手工整理的短语与句子。
- 默认跳过最高频的 1,000 个基础词（`can`/`want`/`way` 这类考试不考的），标题页的 **基础词** 开关可以放回来。
- 每个词带音标、词性、中文释义、词频、词形变化；3,579 个词附 Tatoeba 例句，其余用英文释义兜底。
- 数据来源与许可见 **[DATA-LICENSE.md](DATA-LICENSE.md)**（ECDICT MIT、TSL CC BY-SA 4.0、Tatoeba CC BY 2.0）。
- 标题页可选 IELTS / TOEIC / 混合，可单独开关单词、短语、句子。
- 掌握度按词条累计 0–3 级；「已掌握」统计达到 3 级的词条数。
- 打错的词条进错题本，之后间隔重排再考；答对两次自动移出。错题本支持「专练错词」。
- 进度存在浏览器 localStorage（键 `lexi-strike/v2`），刷新、关掉侧栏都不会丢。

## 声音

音效、朗读（英语发音）、音乐三个开关独立，默认音乐关闭。全部由 Web Audio 现场合成，没有外部音频文件。

## 结构

```
index.js            host 空壳（bundle 需要一个 host 入口）
cordis.patch.yml    把 lexi-strike 条目插进 profile 的插件树
client.js           构建产物：侧边栏标签页 + Canvas 游戏（含打包的词库数据）
src/                源码，按文件名顺序拼接成 client.js
  10-i18n.js        中英文案
  19-words.js       生成：10,035 条词库（词频排序）
  19b-examples.js   生成：Tatoeba 例句
  19c-forms.js      生成：词形变化
  19d-defs.js       生成：无例句时的英文释义
  20-data.js        词库装配 + 手工短语/句子
  30-audio.js       Web Audio 合成音效 / 朗读 / 音乐
  40-engine.js      战斗逻辑、布局、出题、计分、Word Lab
  50-render.js      Canvas 渲染：星空、行星、战机、目标、特效
  60-ui.js          DOM 界面：HUD、标题页、结算、暂停、错题本、Word Lab
build.mjs           拼接构建
```

生成脚本放在仓库外的 `.data/`（`build-corpus.mjs`、`build-examples.mjs`、`build-extra.mjs`），需要 ECDICT 的 `ecdict.csv`、TSL 的 `tsl.csv` 和 Tatoeba 的 `cmn.txt`。已生成的产物已提交，普通安装不需要重跑。

## 许可

代码 [MIT](LICENSE) © 2026 planeHoles。**题库与例句数据另有来源与许可**，见 [DATA-LICENSE.md](DATA-LICENSE.md)。
