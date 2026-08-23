# 常见调整

这里收集了一些对 Omarchy 环境的常见改造。要知道，系统更新偶尔可能需要把某些配置恢复到原始状态。如果这种情况发生了，你的改动不会丢失，而是会被放进同一目录下的 `.bak` 文件里。

如果你搞砸了什么，可以通过 Omarchy Menu 的 _Update > Config_ 把个别配置还原到原始状态。如果你_真的_把一切都搞砸了，可以用 `omarchy-reinstall` 重置所有配置。

### 让所有托盘图标一直显示 {#reveal-all-tray-icons-all-the-time}

默认情况下，Dropbox、1Password、Steam 这类托盘图标被收在托盘展开箭头后面，鼠标悬停才露出来。如果你想让它们一直露着，右键点那个展开箭头打开托盘图标管理器，然后把你想常驻显示的图标钉住（也可以把那些你永远不想看到的藏起来）。

### 圆角窗口 {#rounded-window-corners}

Omarchy 的默认设计是直角，但如果你想让它柔和一点，可以改 `~/.config/hypr/looknfeel.lua`，把 rounding 那段的注释去掉：

```
hl.config({
  decoration = {
    -- Use round window corners.
    rounding = 8,
  },
})
```

### 去掉窗口间距 {#remove-window-gaps}

在笔记本屏幕上，有些人不愿意把任何像素浪费在窗口间距上（甚至连顶栏都不要，用 `Super + Shift + Space` 就能关掉）。你可以用 `Super + Shift + Backspace` 一键关掉所有间距和边框，或者把 `~/.config/hypr/looknfeel.lua` 里这一段的注释去掉来永久移除：

```
hl.config({
  general = {
    -- No gaps between windows or borders.
    gaps_in = 0,
    gaps_out = 0,
    border_size = 0,
  },
})
```
