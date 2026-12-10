# 安装说明

适用于任何一套 **DSH 0.2.x**（DeepSeek Harness）安装。插件本体是纯客户端模块，只有一个 host 空壳（`index.js`），不需要额外的服务端依赖。

## 前置条件

- DSH 已安装并能正常打开 Web 界面（`dsh web` 或 `dsh --profile <名字>`）。
- 界面里有**右侧边栏**（`@deepseek-ai/dsh-web-app` 自带）。本插件不依赖任何第三方侧边栏插件。
- 有 `git`（从 GitHub 安装时）和 `pnpm`（`dsh plugin` 会转调 pnpm，DSH 自带）。

## 方式 A：从 GitHub 安装（推荐）

```bash
# 1. 把包装进目标 profile，例如 web
dsh plugin --profile web add github:planeHoles/lexi-strike
```

```bash
# 2. 让 DSH 把这个包当成 bundle 加载
#    编辑 profile 的 package.json（Windows 默认在 %USERPROFILE%\.dsh\profiles\web\package.json，
#    macOS / Linux 在 ~/.dsh/profiles/web/package.json），把包名加进 dsh.profile.bundles：
```

```json
{
  "name": "dsh-profile-web",
  "dependencies": {
    "@local/lexi-strike": "github:planeHoles/lexi-strike",
    "dsh-better-sidebar": "^0.33.0"
  },
  "dsh": {
    "profile": {
      "bundles": [
        "@deepseek-ai/dsh-base",
        "@deepseek-ai/dsh-web-app",
        "@local/lexi-strike"
      ],
      "patchReload": "live"
    }
  }
}
```

> `patchReload: "live"` 时保存即生效；如果没生效，重启一次 `dsh`。

```bash
# 3. 刷新浏览器页面 → 打开右侧边栏 → 点边栏顶部的 + → 选择「词击 Lexi Strike」
```

## 方式 B：克隆到本地再安装（改代码时用）

```bash
git clone https://github.com/planeHoles/lexi-strike.git
dsh plugin --profile web add /绝对路径/lexi-strike
```

同样需要把 `@local/lexi-strike` 加进 `dsh.profile.bundles`。用本地路径安装时 pnpm 会创建软链接（`link:`），之后改源码、跑一次 `node build.mjs`、刷新页面即可看到效果，不必重装。

## 从源码构建

`client.js` 是构建产物（`src/*.js` 按文件名顺序拼接），仓库里已经提交了构建结果，直接安装不需要 Node 构建。要改代码时：

```bash
cd lexi-strike
node build.mjs          # 重新生成 client.js
node --check client.js  # 语法自检
```

改了 `package.json` / `cordis.patch.yml` 这类元数据后，需要重新 `dsh plugin --profile web add <路径或仓库>` 让 pnpm 更新链接。

## 卸载

1. 从 profile 的 `dsh.profile.bundles` 里删掉 `"@local/lexi-strike"`。
2. `dsh plugin --profile web remove @local/lexi-strike`。
3. 刷新页面。

游戏进度存在浏览器的 `localStorage`，键名 `lexi-strike/v1`；卸载插件不会自动清掉，需要的话在浏览器控制台执行 `localStorage.removeItem('lexi-strike/v1')`。

## 常见问题

| 现象 | 处理 |
| --- | --- |
| 右侧边栏的新标签页列表里没有「词击 Lexi Strike」 | 确认 `dsh.profile.bundles` 里已包含 `@local/lexi-strike`，然后重启 dsh、刷新页面 |
| 侧栏开着但只显示「窗口太矮」 | 拉高窗口或把侧栏拉宽，游戏至少需要约 300px 高度 |
| 页面报错、侧栏白屏 | 打开浏览器控制台看报错；若是 DSH 版本过旧，升级到 0.2.x 再试 |
| 没有声音 | 标题页/暂停页的「音效」「朗读」开关，或浏览器需要一次点击才能播放音频（点一下画面即可） |
| 想换成英文界面 | 跟随 DSH 的界面语言（插件注册了 zh / en 两套文案） |

## 版本与更新

```bash
dsh plugin --profile web add github:planeHoles/lexi-strike   # 重新执行即可拉到最新
```

## 许可

题库为本仓库手工整理，代码可自由取用；如需正式授权条款，请在该仓库补充 LICENSE 文件。
