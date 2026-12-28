# C/C++ 文件依赖图与 Markdown 风格标题

在右侧辅助栏查看文件之间的引用关系，在编辑区按注释标题折叠代码。支持 VS Code 1.151 及以上的本地工作区，不依赖 PlatformIO、ESP32 或外部图形服务。

[下载 VSIX 2.3.0](https://raw.githubusercontent.com/chickencheng/fantasticTools/main/vscode/heading-folds-2.3.0.vsix) · [标题语法](#markdown-风格标题) · [依赖图](#文件依赖图与源码跳转)

![Markdown 风格标题示意图，左边是注释原文，右边是分级标题，下方是折叠后的代码](assets/headings.png)

## 安装

在仓库根目录执行：

```sh
code --install-extension ./vscode/heading-folds-2.3.0.vsix
```

扩展 ID 为 `chickencheng.heading-folds`。使用过项目专用版 `local-project.n16r8-heading-folds` 时，请先在该工作区禁用旧版以避免重复显示。若窗口未刷新，执行 `Developer: Reload Window`。

## Markdown 风格标题

像写 Markdown 一样组织 C/C++ 注释。行首允许缩进，`#` 与标题文字之间留一个空格。普通注释和源文件内容保持原样。

| 写法 | 层级 | 默认样式 | 适合标记 |
| --- | --- | --- | --- |
| `// # 设备管理` | 一级 | 金黄 · 18 px · 粗体 | 模块 |
| `// ## 读取状态` | 二级 | 天蓝 · 17 px | 功能或函数 |
| `// ### 离线处理` | 三级 | 薄荷绿 · 16 px | 流程步骤 |
| `// #### 返回错误码` | 四级 | 浅紫 · 15 px | 条件分支 |

2.2.0 起默认隐藏标题前缀。光标移入或选中标题行时显示原文，移开后恢复预览。若希望始终显示前缀，在设置中关闭 `headingFolds.hideMarkers`。如果之前用 Prettify Symbols 隐藏相同前缀，请移除重复规则。

### 自动编号

从 2.3.0 起，编辑区与右侧标题目录默认显示相同的层级编号。移动、插入或删除标题后，序号按当前文件中的顺序更新。编号只用于显示，复制代码时不会带上序号。上方示意图展示的是关闭编号时的样式。

```text
1 设备管理
  1.1 读取状态
    1.1.1 离线处理
      1.1.1.1 返回错误码
  1.2 保存状态
2 通信管理
```

每个文件单独计数，缺少中间层级时直接接在最近的上级下。关闭编号可在设置中取消勾选 `headingFolds.numberHeadings`。

### 可复制的示例

打开包含 .c、.h、.cpp 或 .hpp 文件的文件夹，在 C 文件中写入：

```c
// # 设备管理
// ## 读取状态
int status(int online)
{
    // ### 离线处理
    if (!online) {
        // #### 返回错误码
        return -1;
    }
    return 0;
}
```

- 点击标题左侧的箭头折叠分区。遇到同级或更高层级标题时结束折叠，函数内标题也会随缩进退出。
- 在上图示例中折叠第 5 行「离线处理」，第 6 至 10 行会一并收起。光标移动到其他行后再查看隐藏前缀的效果。

## 文件依赖图与源码跳转

![依赖图示意图，选中 key.c 后显示文件内的标题和对应行号](assets/graph.png)

上图用示例项目并排展示依赖图与当前文件的标题导航。实际插件在右侧辅助栏上下排列这两部分。

- 打开右侧「依赖图」。箭头由引用者指向被引用文件。悬停突出关联，点击节点打开文件。使用下方菜单在接口和实现间切换，并点击标题跳到对应行。
- 例如，从 main.c 沿箭头找到 key.c，点击该节点，再选择「读取 GPIO 电平」即可定位代码。

## 扫描范围

扩展在本机读取当前文件夹中至多 300 个匹配文件，排除 .git、.pio、build、dist、out、vendor 和 node_modules。图合并同路径同名的头文件和实现文件，按当前文件目录、项目根目录、src 和 include 查找直接引用。它不展开宏、编译条件或编译器自定义搜索路径，图中可能包含条件分支的引用。标题按行匹配。

## 测试与打包

在本目录使用 Node.js 20+ 和 Python 3.10+。测试和打包均无需下载依赖。

```sh
node --test test.cjs
python package.py
```

打包脚本根据 package.json 生成上级目录的 VSIX。卸载命令为 `code --uninstall-extension chickencheng.heading-folds`。

[返回 VS Code 扩展](../README.md) · [MIT](LICENSE)
