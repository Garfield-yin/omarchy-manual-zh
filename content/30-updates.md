# 更新

Omarchy 和你的软件包通过 Omarchy Menu（`Super + Space`）里的 _Update > Omarchy_ 保持最新。

Omarchy 自身是以常规 pacman 包的形式、从 [Omarchy 软件包仓库](https://github.com/omacom-io/omarchy-pkgs)安装的，所以一次更新会：安装[最新的 Omarchy 发行版](https://github.com/basecamp/omarchy/releases)、运行所有待执行的 migration 让你的系统与最新版同步，并从 [Omarchy Arch 镜像](https://github.com/omacom-io/omarchy-mirror)和 [AUR](https://aur.archlinux.org/)（如果你装过 AUR 包）更新所有系统软件包。

有新版本发布时，时钟右边会出现一个圆形箭头图标。点它就开始更新流程。

![update-available](images/update-available.webp)

### 四条通道 {#four-channels}

Omarchy 沿四条通道更新：stable、RC、edge 和 dev。新安装的系统从 stable 通道开始，它跟随[官方发行版](https://github.com/basecamp/omarchy/releases/)，以及那个[稳定版 Omarchy Arch 镜像](https://github.com/omacom-io/omarchy-mirror) —— 后者比最新版落后一个月，这样我们就能在那些需要改配置的新不兼容问题给大家造成麻烦之前先把它们捉出来。

但如果你愿意帮忙发现这类潜在问题，可以跑在 edge 通道上。那会让你的 Omarchy 包跟随最新的开发构建，并允许你在 Arch 包一发布就更新到最新。只有当你对 Linux 很有经验、并且知道怎么救回出问题的系统时，才应该这么做。

在任何大版本发布之前，我们会用 RC 通道做最后的验证。如果你有兴趣参与最后的打磨，来 Discord 的 #omarchy-release-candidates 一起玩。

最后还有 dev 通道，它把 Omarchy 直接链到 `~/omarchy` 里源码的 git 检出，并配合 edge 软件包。只有当你是经验丰富的 Linux 用户、正在直接参与 Omarchy 开发、并且能忍受东西被搞坏时，才该用这条通道。

用 Omarchy Menu 的 _Update > Channel_（或终端里的 `omarchy-channel-set`）在通道之间切换。

### 固件更新 {#firmware-updates}

会过时的不只是你的软件包。很多笔记本和外设通过 Linux Vendor Firmware Service 分发 BIOS、SSD 和扩展坞固件，而 Omarchy Menu 里的 _Update > Firmware_ 会把你硬件那边等着的东西都取回来装上。第一次运行时它会安装 `fwupd`。相当多的固件只能在重启过程中写入，所以被要求重启一次不必惊讶。

### 关于直接用 pacman/yay 更新的警告 {#warning-about-direct-pacman-yay-updates}

如果你已经熟悉 Arch，可能会忍不住自己直接跑 `pacman -Syu` 或 `yay -Syu`。但那样做，你会错过 Omarchy 随新包一起执行的快照、migration 和配置更新。正因如此，Omarchy 实际上会拦下直接的系统升级，并把你指向 `omarchy update`。（如果你真的清楚自己在做什么，这道拦截会告诉你如何为单次操作绕过它。）

### 回滚有问题的更新 {#rolling-back-bad-updates}

如果更新之后出了问题，你可以把系统回滚到更新前拍下的快照。重启，然后在引导菜单里选中你开始更新之前的那个快照即可。

![bootloader](images/bootloader.webp)

如果你的配置文件不知怎么被搞坏了，也可以在终端里执行 `omarchy reinstall` 重装 Omarchy。这会重新安装所有默认的 Omarchy 包、把你切回 stable 并降级那些过新的包，同时重置所有配置文件。注意：这么做会覆盖掉你在 Omarchy 默认配置之上做的所有个人改动！
