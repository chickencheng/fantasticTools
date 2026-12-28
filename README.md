# Fantastic Tools · 妙妙工具箱

给常用软件添一点顺手的小工具。每个工具可以独立安装，用哪个就拿哪个。

[DSH 插件](dsh/README.md) · [VS Code 扩展](vscode/README.md) · [添加工具](#添加工具) · [English](#english)

## 挑一个工具

| 想做什么 | 工具 | 适用环境 | 版本 |
| --- | --- | --- | --- |
| 为 C/C++ 注释设置标题、配色和编号，查看工程依赖图 | [章序 Code Atlas](vscode/heading-folds/README.md) | VS Code · C / C++ | [2.4.0 VSIX](vscode/heading-folds-2.4.0.vsix) |
| 类似网页元素捕捉器，轻松调整背景、透明度和毛玻璃，按时间切换壁纸 | [Any Background](dsh/dsh-any-background/README.zh.md) | DSH Web / 桌面端 | 0.4.2 |
| 在侧栏运行的powershell命令台、记录复用历史命令、图形化选择文件路径 | [命令台](dsh/ps-command-bench/README.md) | DSH 桌面端 · Windows | 0.7.0 |

## VS Code 功能预览

**章序 Code Atlas** 提供[可视化标题设置](vscode/heading-folds/README.md#标题设置)，支持四级字体、字号、配色和编号规则，可按项目保存。

在 C/C++ 注释中使用 `// #` 到 `// ####`，标题会按模块、功能和步骤自动编号。下图对比原文、分级标题和折叠后的效果。

[![Markdown 风格的四级标题与折叠示意](vscode/heading-folds/assets/headings.png)](vscode/heading-folds/README.md#markdown-风格标题)

点击文件节点打开源码，再从标题目录跳到对应行。

[![文件依赖图与标题导航示意](vscode/heading-folds/assets/graph.png)](vscode/heading-folds/README.md#文件依赖图与源码跳转)

## 快速安装

克隆后在仓库根目录运行对应命令。只需要 VS Code 扩展时，也可以直接下载 [VSIX 安装包](https://raw.githubusercontent.com/chickencheng/fantasticTools/main/vscode/heading-folds-2.4.0.vsix)，用 VS Code 的 **Extensions: Install from VSIX…** 打开。

```sh
git clone https://github.com/chickencheng/fantasticTools.git
cd fantasticTools
```

**VS Code · 章序 Code Atlas**

```sh
code --install-extension ./vscode/heading-folds-2.4.0.vsix
```

打开 C/C++ 工程，点击右侧辅助栏的「依赖图」。在代码里写下 `// # 模块` 和 `// ## 功能` 即可使用标题折叠。

**DSH · 背景插件**

```sh
dsh plugin --profile web add dsh-any-background
```

**DSH · Windows 命令台**

```powershell
.\dsh\ps-command-bench\install.ps1
```

安装 DSH 插件后请完全退出并重新启动 DSH。命令台以当前用户权限运行命令，仅限本机使用。原先两个插件的目录已移至 `dsh/`，已安装的插件无需迁移。详见 [安装、升级与卸载说明](dsh/README.md)。

## 仓库结构

```text
fantasticTools/
├── dsh/
│   ├── dsh-any-background/       主题与壁纸
│   └── ps-command-bench/         PowerShell 命令台
└── vscode/
    ├── heading-folds/            扩展源码、测试和打包脚本
    └── heading-folds-2.4.0.vsix  可直接安装的扩展
```

## 添加工具

按宿主或用途分组，每个工具使用独立目录。新增类别时创建同级目录，给工具写一份包含用途、运行环境、安装、示例和卸载方法的 README，并更新首页索引。

- DSH 插件保留可安装的 `lib/` 和原作者许可。VS Code 扩展同时提供源码和版本化安装包。
- 不提交密钥、个人路径、用户数据、依赖缓存或 `node_modules/`。
- 在短分支上开发，验证后合并到 `main`。提交示例为 `feat(vscode): 添加文件依赖图`。
- 文本使用 UTF-8，脚本行尾见 [.gitattributes](.gitattributes)。

## English

Independent tools for DSH and VS Code. Browse the [DSH plugins](dsh/README.md#english) or install the [C/C++ dependency graph and heading folding extension](vscode/heading-folds/README.md). Each tool works independently.

[MIT](LICENSE) · 各工具保留自己的许可与作者信息。[Any Background](https://github.com/Tkingxiao/dsh-any-background) 由 Tkingxiao 开发。
