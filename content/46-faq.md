# 常见问题

### 怎么在键盘布局之间切换？ {#how-do-i-switch-between-keyboard-layouts}

编辑 `~/.config/hypr/input.lua` 文件，加上下面这段，就能用 `Left Alt + Right Alt` 切换布局：

```
hl.config({
  input = {
    -- Use multiple keyboard layouts and switch between them with Left Alt + Right Alt
    kb_layout = "us,fr",
    kb_options = "compose:caps,shift:both_capslock_cancel,grp:alts_toggle",
  },
})
```

配置了多种布局之后，顶栏会自动显示你当前的键盘布局（点它也能切换）。

### 怎么把时钟改成 12 小时制？ {#how-do-i-change-the-clock-format-to-12-hour}

右键点顶栏上的时钟，可以在几种常见格式之间轮换，其中就包括 12 小时制。你也可以直接设置格式：

```
omarchy bar set omarchy.clock format "dddd h:mm AP"
```

这会显示成 Sunday 10:55 AM。

### 怎么改时区？ {#how-do-i-change-my-timezone}

运行 Omarchy Menu 里的 _Update > Timezone_ 然后从列表里挑。如果时区是对的但时钟本身走偏了，_Update > Time_ 会替你重启时间同步。

### 怎么改 DNS、分享 Wi-Fi、或者测连接速度？ {#how-do-i-change-my-dns-share-my-wifi-or-check-my-connection-speed}

这些都在[网络](35-networking.md)一章。

### 怎么看我的磁盘有多快？ {#how-do-i-check-how-fast-my-disk-is}

_Trigger > Speed Test > Disk Speed Test_ 会实测你硬盘的读写速度，终端里则是 `omarchy disk speedtest`。

### 为什么我在 Chromium 里登不上 Google 账号？ {#why-cant-i-sign-into-my-google-account-in-chromium}

纯开源的 Chromium 构建版本不附带 Google 账号登录所需的 OAuth 凭据。运行 Omarchy Menu 里的 _Install > Service > Chromium Account_ 把它们加上，重启浏览器，登录就能通过了。

### 怎么添加打印机？ {#how-do-i-add-a-printer}

打印功能开箱即用，所以你网络上的打印机通常已经被发现了。从应用启动器（`Super + Space`）启动 _Print Settings_ 就能看到有哪些，也可以手动添加或设置默认。打印成 PDF 文件则完全不需要打印机。

### 怎么改截图或录屏的保存位置？ {#how-do-i-change-where-screenshots-or-screenrecordings-are-saved}

如果你想让截图存到 `~/Pictures/Screenshots` 而不是 `~/Pictures`，可以把下面这行加进 `~/.config/uwsm/env.d/` 下的某个文件（比如 `~/.config/uwsm/env.d/capture`）：

```
export OMARCHY_SCREENSHOT_DIR="$HOME/Pictures/Screenshots"
```

录屏同理，用 `OMARCHY_SCREENRECORD_DIR`。

记得先把你要保存到的目录创建出来，并重启 Omarchy 让它生效。

### 怎么让 Apple Studio Display 的扬声器和摄像头工作？ {#how-do-i-get-the-speakers-webcam-working-on-my-apple-studio-display}

你会以为插上 USB-C 就该一切正常，可惜并非如此。我找到的可靠办法是用 [WJESOG DisplayPort + USB-A ⇒ USB-C 线](https://www.amazon.com/WJESOG-DisplayPort-Adapter-Converter-Thunderbolt/dp/B0BNX7MS6N/)。这样扬声器和摄像头就工作得妥妥的。

记住，Omarchy 对 Apple 显示器（Studio 和 XDR 都算）内置了亮度控制，用普通的键盘亮度键就行。

### 怎么把多余的软件都清掉？ {#how-do-i-get-rid-of-all-the-extra-software}

如果你不想要 Obsidian、LibreOffice 或者其他预装的东西，移除起来非常容易。

运行 _Remove > Package_ 查看所有已安装的包。然后用 tab 选中你想移除的任意包，按 return 开始移除选中的一切。

你也可以用 Omarchy Menu 的 _Remove > Web App_ 移除任何你不想要的预装 Web 应用。

或者运行 _Remove > Preinstalls_ 一次性清扫掉所有预装的附加内容 —— Web 应用、TUI 和可选应用。启动它们的那些快捷键也会随之消失，于是你会得到一张干净的绑定白纸，可以在 `~/.config/hypr/bindings.lua` 里填上你自己的。

---

关于错误和坏掉的地方，见[故障排查](45-troubleshooting.md)。
