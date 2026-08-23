# TUI 应用

## Lazygit

[Lazygit](https://github.com/jesseduffield/lazygit) 是 GitHub Desktop 这类应用的一个令人愉快的替代品，而且它跑在终端里。

你可以直接运行它：进入任意由 git 管理的目录，敲 `lazygit`。也可以在 Neovim 里用 `Space G G` 启动它。

用 `Tab` 在各个窗格之间切换。在 Files 窗格里用 `Space` 选中要暂存的文件，然后用 `c` 创建新提交。按 `?` 可以看到所有可用命令。

## Lazydocker

[Lazydocker](https://github.com/jesseduffield/lazydocker) 和 Lazygit 秉持同样的理念，为管理你的容器和镜像提供终端界面。

用 `Super + Shift + D` 启动它。

用 `s` 停止容器，用 `r` 启动/重启。按 `?` 看所有命令。

## Btop

[Btop](https://github.com/aristocratos/btop) 是一个漂亮的资源管理器，显示内存、CPU、磁盘和网络使用情况。它也列出所有活跃进程，并允许你管理它们。

Omarchy 把它叫做 Activity，按 `Super + Ctrl + T` 启动。它以浮动窗口打开，你可以用 `Super + T` 把它并入平铺。

## Herdr

[Herdr](https://github.com/omacom-io/herdr) 是一个终端工作区管理器，提供工作区、标签页和窗格，并把它们统统留在一个持久会话里，你可以随时分离、稍后回来。

用 `Super + Ctrl + Return` 启动它（或者重新接回你已有的会话）。Omarchy 附带的 Herdr 配置对齐了它的 Tmux 配置，所以这里的前缀键同样是 `Ctrl + Space`。用 `Super + Ctrl + K` 可以浏览全部键位绑定。

## Fastfetch

[Fastfetch](https://github.com/fastfetch-cli/fastfetch) 显示系统信息，比如内核版本、开机时长、主题、CPU、内存等等。它是流行工具 neofetch 的后继者。

Omarchy 把它封装成了 Omarchy Menu（`Super + Space`）里的 _About_。

## 磁盘占用

当硬盘被塞满而你完全不知道是什么在吃空间时，从应用启动器（`Super + Space`）启动 _Disk Usage_。它是交互模式下的 [dua](https://github.com/Byron/dua-cli)，对准整个文件系统，所以你可以按体积从大到小一路走进那个罪魁祸首目录，并直接在里面删除。

## Cliamp

[Cliamp](https://www.cliamp.stream/) 是一个受 Winamp 2.x 启发的复古终端音乐播放器，还内置了播 lo-fi 的电台。用 `Super + Shift + Alt + M` 启动，或者从 Omarchy Menu 的 _Apps_ 下打开。按 `?` 看完整键位列表。

## Wi-Fi 和蓝牙呢？

你不会找到 Wi-Fi 和蓝牙的 TUI —— 那些活儿归 Omarchy shell 管。点顶栏上的 Wi-Fi 图标（或按 `Super + Ctrl + W`）查看并连接网络，点蓝牙图标（或按 `Super + Ctrl + B`）配对和连接设备。完整说明见[网络](35-networking.md)。

## 添加你自己的

任何终端程序都能享受完整的「应用待遇」。去 Omarchy Menu（`Super + Space`）的 _Install > TUI_，给它一个名字、一条启动命令、一种窗口样式和一个图标，它就会像其他应用一样出现在应用启动器里。想撤掉可以在 _Remove > TUI_ 下操作。
