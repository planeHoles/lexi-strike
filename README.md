# 词击 Lexi Strike

> 右侧栏里的雅思 / 托业词汇射击游戏。读中文提示，锁定对应的英文单词、短语或句子，在它坠入大气层之前把它打下来。

![标题页](docs/preview-title.png)

![出题](docs/preview-play.png)

![命中](docs/preview-hit.png)

一个 DSH（DeepSeek Harness）侧边栏插件：装好之后，右侧边栏多一个标签页，点开即玩，不需要切窗口。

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

## 题库与进度

- 212 条自制词条：雅思 119（87 词 / 22 短语 / 10 句）、托业 93（58 词 / 23 短语 / 12 句）。
- 标题页可选 IELTS / TOEIC / 混合，可单独开关单词、短语、句子。
- 掌握度按词条累计 0–3 级；「已掌握」统计达到 3 级的词条数。
- 打错的词条进错题本，之后间隔重排再考；答对两次自动移出。错题本支持「专练错词」。
- 进度存在浏览器 localStorage（键 `lexi-strike/v1`），刷新、关掉侧栏都不会丢。

## 声音

音效、朗读（英语发音）、音乐三个开关独立，默认音乐关闭。全部由 Web Audio 现场合成，没有外部音频文件。

## 结构

```
index.js            host 空壳（bundle 需要一个 host 入口）
cordis.patch.yml    把 lexi-strike 条目插进 profile 的插件树
client.js           构建产物：侧边栏标签页 + Canvas 游戏
src/                源码，按文件名顺序拼接成 client.js
  10-i18n.js        中英文案
  20-data.js        212 条词库
  30-audio.js       Web Audio 合成音效 / 朗读 / 音乐
  40-engine.js      战斗逻辑、布局、出题、计分
  50-render.js      Canvas 渲染：星空、行星、战机、目标、特效
  60-ui.js          DOM 界面：HUD、标题页、结算、暂停、错题本
build.mjs           拼接构建
```

## 许可

[MIT](LICENSE) © 2026 planeHoles。题库为本项目手工整理，同样以 MIT 授权。
