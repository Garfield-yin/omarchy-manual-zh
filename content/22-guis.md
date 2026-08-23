# GUI 应用

## Files

Files（Nautilus）是图形文件管理器。`Super + Shift + F` 打开它，`Super + Shift + Alt + F` 则直接在你终端所处的目录打开，能省掉大量点击。`Ctrl + L` 让你直接输入路径，而在任意文件上按 `Space` 会给你一个快速预览，不用真的打开它。

插上 U 盘或 SD 卡会自动挂载，直接出现在侧边栏里。要做更复杂的事 —— 格式化驱动器、检查 SMART 健康状况、创建分区 —— 从应用启动器（`Super + Space`）启动 _Disks_。

双击遵循合理的默认：图片用 imv 打开，视频用 mpv，PDF 用 Document Viewer，纯文本用 Neovim。

## Obsidian

[Obsidian](https://obsidian.md/) 是一个免费且高度可扩展的笔记应用，用简单的 Markdown 文件存储内容。

Obsidian 在所有用途下都免费，包括个人、商业和非营利用途。

Obsidian 也提供[商业版同步服务](https://obsidian.md/sync)，可与 iOS 和 Android 上的移动应用同步（https://obsidian.md/pricing）。

用 `Super + Shift + O` 启动 Obsidian。想用主题同步，你必须在设置里选择 `Omarchy` 主题。

## Omawrite

[Omawrite](https://github.com/omacom-io/omawrite) 是 Omarchy 自家的、简单到极致的 Markdown 写作应用。没有 vault，没有插件，就你和文字。

用 `Super + Shift + W` 启动 Omawrite。

## Pinta

[Pinta](https://www.pinta-project.com/) 是一个基础的图像编辑工具，很适合裁剪、缩放和其他基本操作。别指望它是 Photoshop 的替代品。不过魔棒和图层它还是有的！

通过应用启动器（`Super + Space`）启动 Pinta。

## Aether

[Aether](https://github.com/bjarneo/aether) 是一个主题工具，它能从背景图里提取颜色，并把它们变成一套完整而协调的主题。这是[自己做主题](43-making-your-own-theme.md)最省事的办法。

通过应用启动器（`Super + Space`）启动 Aether。

## LocalSend

[LocalSend](https://localsend.org/) 让你把文件发给同一网络下运行该应用的其他设备，就像苹果的 AirDrop。不过它是跨平台的，所以你可以在 Windows、macOS、Android、iOS，当然还有 Linux 之间互传文件。

用 `Super + Ctrl + S` 或 Omarchy Menu 的 _Trigger > Share_ 打开分享菜单。它给你四个选项：

- **Clipboard** 把你复制的内容作为文本文件发出去。想把一个链接或一段代码弄到手机上而不必给自己发邮件时非常好用。
- **File** 打开文件选择器，可以一次选多个。
- **Folder** 发送整个目录。
- **Receive** 打开 LocalSend 本体，好让别的设备发东西给你。

同样的事在终端里是 `omarchy share clipboard`、`omarchy share file [path]` 和 `omarchy share folder [path]`。不写路径就会弹出选择器。

你也可以直接从文件管理器发送：在 Nautilus 里右键任意选中项，选 _Send via LocalSend_。

Omarchy 的防火墙默认是关闭的，只对 LocalSend 的端口开放，所以全新安装上这个功能开箱即用。见[安全](48-security.md)。

## LibreOffice

[LibreOffice](https://www.libreoffice.org/) 是一套完整的办公软件，含文字处理、电子表格、演示文稿、绘图应用等等。它兼容 Microsoft Office 的文件，所以要打开那些 Word 文档，这是个很好的办法。

通过应用启动器（`Super + Space`）启动 LibreOffice。

## Omacalc

[Omacalc](https://github.com/omacom-io/omacalc) 是 Omarchy 自家的、简单到极致的计算器，以浮动窗口打开。

用 `Super + Ctrl + Q` 启动 Omacalc（如果你的键盘上有计算器键，按那个也行）。

## Signal

[Signal](https://signal.org/) 是端到端加密通讯的开路先锋，对于任何不想把消息交给那几家科技巨头的人来说，都是个很好的选择。

用 `Super + Shift + G` 启动 Signal。它不在基础安装里，所以你第一次按这个键时，Omarchy 会提出替你安装（在 Omarchy Menu 的 _Install > Service_ 下也有）。

## mpv

[mpv](https://mpv.io/) 是一个简单、快速的媒体播放器，几乎能播放任何来源的任何东西。看视频很合适。

通过应用启动器（`Super + Space`）启动 mpv，或者直接在文件管理器里双击一个视频。

## OBS Studio

[OBS Studio](https://obsproject.com/) 让你从多路输入录制或推流视频。你可以把屏幕录制、摄像头和麦克风输入混在一起。Omarchy 的演示视频就是用它录的。

通过应用启动器（`Super + Space`）启动 OBS Studio。

## Kdenlive

[Kdenlive](https://kdenlive.org/) 是一个出色的视频编辑器。用来在分享之前处理 OBS Studio 录出来的视频再合适不过。

通过应用启动器（`Super + Space`）启动 Kdenlive。

## Omacut

[Omacut](https://github.com/omacom-io/omacut) 是 Omarchy 自家的、简单到极致的视频裁剪工具。当你只是想把一段片子的头尾切掉时，它比开一个完整的视频编辑器划算多了。

通过应用启动器（`Super + Space`）启动 Omacut。
