# C/C++ 依赖图与标题折叠

在右侧辅助栏查看文件之间的引用关系，在编辑区按注释标题折叠代码。支持 VS Code 1.151 及以上的本地工作区，不依赖 PlatformIO、ESP32 或外部图形服务。

## 安装

在仓库根目录执行：

```sh
code --install-extension ./vscode/heading-folds-2.1.0.vsix
```

扩展 ID 为 `chickencheng.heading-folds`。使用过项目专用版 `local-project.n16r8-heading-folds` 时，请先在该工作区禁用旧版以避免重复显示。若窗口未刷新，执行 `Developer: Reload Window`。

## 试一试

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
- 打开右侧「依赖图」。箭头由引用者指向被引用文件。悬停突出关联，点击节点打开文件。使用下方菜单在接口和实现间切换，并点击标题跳到对应行。
- 标题字号从 18 到 15 px 逐级缩小，使用金黄、天蓝、薄荷绿和浅紫。样式只作用于编辑器显示，保留源码中的注释符号。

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
