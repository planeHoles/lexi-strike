# 安装说明

适用于任何一套 **DSH 0.2.x**（DeepSeek Harness）。插件本体是纯客户端模块，host 侧只有一个空壳（`index.js`），没有额外服务端依赖，也不需要构建（`client.js` 已随仓库提交）。

## 前置条件

- DSH 已安装、能正常打开 Web 界面（`dsh web` 或 `dsh --profile <名字>`）。
- 界面里有**右侧边栏**（`@deepseek-ai/dsh-web-app` 自带）。本插件不依赖任何第三方侧边栏插件。
- 有 `git`；`dsh plugin` 会转调 pnpm（DSH 自带）。

## 一、从 GitHub 安装（推荐）

```bash
dsh plugin --profile web add github:planeHoles/lexi-strike
```

这条命令做两件事：把包装进该 profile 的 `node_modules`，并把 `@local/lexi-strike` 写进 profile `package.json` 的 `dsh.profile.bundles`。

确认一下（如果 `bundles` 里没有这一项，手动补上，注意保持 JSON 合法、文件编码为 **UTF-8 无 BOM**）：

```jsonc
// %USERPROFILE%\.dsh\profiles\web\package.json   （macOS / Linux: ~/.dsh/profiles/web/package.json）
{
  "dsh": {
    "profile": {
      "bundles": [
        "@deepseek-ai/dsh-base",
        "@deepseek-ai/dsh-web-app",
        "@local/lexi-strike"        // ← 加上这一项
      ],
      "patchReload": "live"
    }
  }
}
```

然后重启一次 `dsh`（`patchReload: "live"` 时通常保存即生效，但重启最稳），**刷新浏览器页面**，打开右侧边栏 → 点顶部的 `+` → 选择「词击 Lexi Strike」。

> 已实测：在全新的空 profile 上执行上面这条 `add` 命令，装完启动后右侧边栏能出现入口并正常进入游戏。

## 二、克隆到本地再安装（要改代码时用）

```bash
git clone https://github.com/planeHoles/lexi-strike.git
dsh plugin --profile web add /绝对路径/lexi-strike
```

同样确认 `@local/lexi-strike` 在 `dsh.profile.bundles` 里。用本地路径安装时 pnpm 建的是软链接（`link:`），之后改源码、`node build.mjs`、刷新页面即可生效，不用重装。

## 三、改源码与构建

`client.js` 是构建产物：`src/*.js` 按文件名顺序拼接。

```bash
cd lexi-strike
node build.mjs          # 重新生成 client.js
node --check client.js  # 语法自检
```

改了 `package.json`、`cordis.patch.yml` 这类元数据后，需要重新执行一次 `dsh plugin --profile web add <路径或仓库>`，让 pnpm 刷新链接与依赖记录。

## 四、更新

```bash
dsh plugin --profile web add github:planeHoles/lexi-strike
```

再重启 dsh、刷新页面。

## 五、卸载

1. 从 profile 的 `dsh.profile.bundles` 里删掉 `"@local/lexi-strike"`。
2. `dsh plugin --profile web remove @local/lexi-strike`。
3. 刷新页面。

游戏进度存在浏览器 `localStorage`，键名 `lexi-strike/v1`。卸载插件不会自动清掉它，需要的话在浏览器控制台执行：

```js
localStorage.removeItem('lexi-strike/v1')
```

## 六、常见问题

| 现象 | 处理 |
| --- | --- |
| 新标签页列表里没有「词击 Lexi Strike」 | 确认 `dsh.profile.bundles` 含 `@local/lexi-strike`；重启 dsh 并刷新页面 |
| 启动时报 `Unexpected token` / JSON 解析错 | profile 的 `package.json` 被写成了带 BOM 的 UTF-8，改成「UTF-8 无 BOM」 |
| 侧栏里只显示「窗口太矮」 | 拉高窗口或拉宽侧栏，游戏至少需要约 300px 高度 |
| 侧栏白屏 / 页面报错 | 打开浏览器控制台看报错；DSH 版本过旧时先升到 0.2.x |
| 没有声音 | 标题页/暂停页有「音效」「朗读」开关；浏览器要求先有一次点击才允许播放音频 |
| 想用英文界面 | 跟随 DSH 的界面语言，插件注册了 zh / en 两套文案 |
| 和 dsh-better-sidebar 冲突吗 | 不冲突，也不依赖它：游戏挂的是 DSH 内置右侧边栏的标签页插槽 |

## 七、许可

[MIT](LICENSE) © 2026 planeHoles。题库为本仓库手工整理，同样以 MIT 授权；可自由使用、修改、再分发，保留版权与许可声明即可。
