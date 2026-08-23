# 显示器

Omarchy 默认假设你用的是支持 2 倍缩放的 retina 级显示器。想要那种漂亮、锐利的程序员字体，就得靠这个。几乎所有配高分屏的新款高端笔记本都是照这个优化的。27 英寸 5K 的 [Apple Studio Display](https://www.apple.com/studio-display/)/[ProArt PA27JCV](https://www.asus.com/us/displays-desktops/monitors/proart/proart-display-5k-pa27jcv/)/[Samsung S9](https://www.samsung.com/us/computing/monitors/5k/27-viewfinity-s9-5k-monitor-with-thunderbolt-4-matte-display-and-smart-features-ls27c900panxza/)/[Kuycon G27P](https://kuycon.us/monitors/G27P/)，或者 32 英寸 6K 的 [Apple XDR](https://www.apple.com/pro-display-xdr/)/[ProArt PA32QCV](https://www.asus.com/displays-desktops/monitors/proart/proart-display-6k-pa32qcv/)/[Kuycon G32P](https://kuycon.us/monitors/G32P/)，你也会想这么跑。

但如果你的显示器 PPI 达不到 218 或以上，那就需要改显示器设置了。举个例子，如果你用的是 27 或 32 英寸 4K，可以打开 `~/.config/hypr/monitors.lua`（通过 Omarchy Menu 的 _Setup > Monitors_），切到针对这一组合的推荐值来使用分数缩放：

```lua
local omarchy_gdk_scale = 2
local omarchy_monitor_scale = 1.6
```

如果你用的是 1080p 或 1440p 显示器，那多半直接用 1 倍缩放就好：

```lua
local omarchy_gdk_scale = 1
local omarchy_monitor_scale = 1
```

对 `GDK_SCALE` 的改动只对改动之后启动的应用生效（而且 GTK 只认整数，所以把它保持在你显示器缩放值最接近的整数上）。所以改完之后，记得把那些显示得过大的窗口退掉（或者用 `Ctrl + Alt + Del` 关掉所有窗口！）。

你也可以用 `Super + /` 向上、`Super + Alt + /` 向下，快速在几档主要的显示器缩放比例（1x、1.25x、1.6x、2x、3x、4x）之间切换。如果你用的是默认配置，这些改动重启之后也会保留。

### 让文字变大或变小 {#making-text-bigger-or-smaller}

显示器缩放改的是所有东西的尺寸。如果你只是想让_文字_变大或变小，有一个专门的旋钮：

```
omarchy display text size 14
```

它接受 9 到 20 之间的像素值，并让 Omarchy shell、GTK 应用和你的终端一起变动，这样整个桌面的比例保持协调。不带参数运行可以看当前值，`omarchy display text size reset` 回到默认。Foot 是唯一的掉队者：它没有重载配置的办法，所以已经开着的终端会保持旧尺寸，直到你新开一个。

### 笔记本的扩展与镜像显示 {#extending-and-mirroring-laptop-displays}

当你给笔记本接上外接屏时，画面默认是扩展的。但你可以通过 Omarchy Menu 的 _Trigger > Hardware_ 或 `Super + Ctrl + Alt + Delete` 改成镜像。当外接屏是投影仪、而你想一边工作一边演示时，这一点尤其有用。

在扩展模式下，合上笔记本盖子会自动关掉内屏，打开盖子又会开回来。你也可以通过 Omarchy Menu 的 _Trigger > Hardware_ 或 `Super + Ctrl + Delete` 手动控制。

### 多屏排布 {#arranging-multiple-screens}

Hyprland 对多屏支持得很好。关于怎么排布它们，详见 [Hyprland 显示器文档](https://wiki.hypr.land/Configuring/Basics/Monitors/)。你还可以[把特定工作区绑定到特定显示器](https://wiki.hypr.land/Configuring/Basics/Workspace-Rules/)。在 Omarchy 里，这些规则以 `hl.monitor` 条目的形式写在 `~/.config/hypr/monitors.lua` 里 —— 该文件出厂时就带了注释掉的示例，演示怎么把某块显示器固定到指定分辨率、位置和旋转角度。

如果你想要一个 TUI 来帮你摆多屏位置，也可以看看 [Hyprmon](https://github.com/erans/hyprmon/)。

### 控制亮度 {#controlling-brightness}

显示器亮度由专门的亮度加/减功能键控制。按这些键时按住 shift，会直接到最大或最小亮度。这些键控制的是你当前聚焦的那块屏幕，所以支持 DDC/CI 的外接显示器和笔记本内屏是一样的调法。

### Apple 显示器 {#apple-displays}

如果你用的是 Apple 显示器，只要焦点在它上面，普通的键盘亮度键也会自动生效。这是通过 `asdcontrol` 命令实现的。

注意，如果你用的是 Apple 6K XDR 显示器，可能会在 `hyprctl monitors` 的列表里看到一块幽灵屏幕。你可以通过 _Setup > Monitors_ 用类似 `hl.monitor({ output = "DP-2", disabled = true })` 的写法把它关掉。

在 Intel 机器上，你应该用普通的 Thunderbolt 线连接 Apple 显示器。在其他没有 Thunderbolt 的机器上，通常得用 [DP + USB-A → USB-C 线](https://www.amazon.com/dp/B0BNX7MS6N)才行。
