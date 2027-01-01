# 桌面小伙伴

一个轻巧的 2D 矢量桌面宠物：它待在透明悬浮小窗里，会呼吸、眨眼、摆尾、洗脸和伸懒腰，不会在屏幕上乱跑。

## 下载安装（无需安装 Node.js）

**最新版本：v2.0.0**

- [Windows x64 安装器（.exe）](https://github.com/huangtianyuanlaika/zhum/releases/download/v2.0.0/Zhum-Desktop-Pet-2.0.0-Windows-x64.exe)：下载后运行，按提示完成安装。
- [Linux x64 安装包（.deb）](https://github.com/huangtianyuanlaika/zhum/releases/download/v2.0.0/Zhum-Desktop-Pet-2.0.0-Linux-amd64.deb)：下载后用系统软件安装器打开。
- [查看所有版本及更新说明](https://github.com/huangtianyuanlaika/zhum/releases)

安装包已包含应用运行所需的程序文件，不需要另外安装 Node.js、npm 或 Three.js。Linux 软件包管理器可能会按系统配置自动安装运行所需的系统库。

## 开发运行

开发运行需要 Node.js 和 npm：

```bash
npm install
npm start
```

## 使用

- 打开应用只显示透明背景的 2D 矢量宠物；宠物会眨眼、呼吸、摆耳朵和摇尾巴，还会梳理、观察四周和伸懒腰，轻点会开心地跳一下。
- 长按宠物约 0.75 秒即可隐藏；按住并拖动宠物可移动小窗。
- 点击系统托盘图标可重新显示。右键宠物或打开托盘菜单可选择小猫、兔兔或小狗，以及设置数量（1–3 只）。
- 从托盘菜单选择“退出”可关闭应用。

宠物始终待在小型透明窗口中，不会全屏或自行移动。
