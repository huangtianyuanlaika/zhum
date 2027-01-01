# 桌面小伙伴

一个轻巧的 3D 桌面宠物：它待在固定大小的悬浮小窗里，会轻轻摇摆、摆动尾巴，不会在屏幕上到处乱跑。

## 下载安装（无需安装 Node.js）

**最新版本：v1.1.0**

- [Windows x64 安装器（.exe）](https://github.com/huangtianyuanlaika/zhum/releases/download/v1.1.0/Zhum-Desktop-Pet-1.1.0-Windows-x64.exe)：下载后运行，按提示完成安装。
- [Linux x64 安装包（.deb）](https://github.com/huangtianyuanlaika/zhum/releases/download/v1.1.0/Zhum-Desktop-Pet-1.1.0-Linux-amd64.deb)：下载后用系统软件安装器打开。
- [查看所有版本及更新说明](https://github.com/huangtianyuanlaika/zhum/releases)

安装包已包含应用运行所需的程序文件，不需要另外安装 Node.js、npm 或 Three.js。Linux 软件包管理器可能会按系统配置自动安装运行所需的系统库。

## 开发运行

开发运行需要 Node.js 和 npm：

```bash
npm install
npm start
```

## 使用

- 小伙伴会显示在桌面顶层的小窗口中；拖动窗口顶部可以调整位置。
- 点击右上角的 `×` 可隐藏小伙伴，点击系统托盘图标或选择“显示 / 隐藏小伙伴”可重新打开。
- 可选择小猫、兔兔或小狗，并设置同时陪伴的数量（1–3 只）。
- 点击宠物可以切换陪伴语。
- 从托盘菜单选择“退出”可关闭应用。

窗口尺寸固定为 340 × 440，切换样式和数量时宠物只会在小窗内排列，不会全屏或自行移动。
