# Obsidian 插件

[返回工具箱](../README.md) · [下载三个插件](https://raw.githubusercontent.com/chickencheng/fantasticTools/main/obsidian/starry-suite.zip)

可以单独装一个，也可以一起用。三个都是第三方插件，包括负责配色的 starry-theme。

| 想做什么 | 使用说明 | 最低版本 | 安装包 |
| --- | --- | --- | --- |
| 管理待办、日程和打卡 | [starry-home](starry-home/README.md) | 1.6.0 桌面版 | [下载 1.8.14](https://raw.githubusercontent.com/chickencheng/fantasticTools/main/obsidian/starry-home-1.8.14.zip) |
| 看看哪些笔记互相引用 | [starry-graph](starry-graph/README.md) | 1.7.2 | [下载 1.1.2](https://raw.githubusercontent.com/chickencheng/fantasticTools/main/obsidian/starry-graph-1.1.2.zip) |
| 更换配色和笔记样式 | [starry-theme](starry-theme/README.md) | 1.6.0 | [下载 1.1.1](https://raw.githubusercontent.com/chickencheng/fantasticTools/main/obsidian/starry-theme-1.1.1.zip) |

## 安装

1. 下载并解压 ZIP。打开你要使用的笔记库文件夹，找到隐藏目录 `.obsidian`。
2. 把解压出的插件文件夹放进 `.obsidian/plugins/`。如果没有 `plugins` 文件夹，可以新建一个。
3. 检查文件层级。例如主页插件的清单应在 `.obsidian/plugins/starry-home/manifest.json`。
4. 重启 Obsidian，在「设置 → 第三方插件」中启用需要的插件。如果处于受限模式，先查看并确认插件来源可信，再允许第三方插件。

## 更新和卸载

更新前先停用插件并备份插件目录。把新版文件复制进原目录，保留自己的 `data.json`，然后重新启用。直接删除旧目录会丢失布局、配色或图谱的固定位置。

只想暂时关闭功能，停用插件即可。确定不再使用时，在第三方插件列表中卸载。

## 找不到插件？

确认解压后没有多套一层同名文件夹，并检查 Obsidian 版本。starry-home 仅支持桌面版。三个插件都能在第三方插件列表中搜索 `starry` 找到。
