# 故障排查

### 我一更新就把系统搞坏了！ {#i-broke-my-system-with-an-update}

先试着把系统[回滚](47-system-snapshots.md)到这次更新之前的版本。如果不管用，用 `omarchy-debug` 把信息带到 Discord 的 #omarchy-help 频道说明你的问题。如果这些都失败了，你可以用 `omarchy-reinstall` 重装默认配置和软件包。

### 为什么有些应用在我屏幕上这么大？ {#why-are-some-apps-so-large-on-my-display}

Omarchy 假定的是 2 倍高分屏，这需要在 `~/.config/hypr/monitors.lua` 里把 `GDK_SCALE` 设为 2。但如果你用的是 1 倍屏，可以把 `local omarchy_gdk_scale = 2` 改成 1（然后重启那些显示过大的应用）。见[显示器一章](33-monitors.md)。

对于 Spotify，你可以用 `Ctrl + Minus` 缩小界面（用 `Ctrl + Plus` 放大）。

### 为什么 Caps Lock 不管用？ {#why-isnt-caps-lock-working}

在 Omarchy 里，Caps Lock 被指定为 xcompose 键。[快捷 emoji](07-hotkeys.md#quick-emojis) 和[其他自动补全](07-hotkeys.md#quick-completions)靠的就是它。如果你实在怀念 Caps Lock，可以编辑 `~/.config/hypr/input.lua` 把 xcompose 键重映射到别处，比如设成右 alt 键：

```
hl.config({
  input = {
    kb_options = "compose:ralt",
  },
})
```

### 我的 Wi-Fi、蓝牙、音频或触控板突然不工作了 {#my-wifi-bluetooth-audio-or-trackpad-just-stopped-working}

在重启之前，先试着单独重启出问题的那个子系统。Omarchy Menu 的 _Update > Hardware_ 下有 Wi-Fi、蓝牙、音频和触控板，重新加载其中之一就能解决大多数「五分钟前还好好的」的情况 —— 死活连不上的蓝牙耳机、挂起之后就没反应的触控板、拔掉显示器之后消失的声音。

### 为什么我的外接音箱不出声？ {#why-are-my-external-speakers-not-playing}

多半是因为它们没被设为主输出。点顶栏右侧的喇叭图标，会打开音量弹窗，你可以在那里选择输出设备（也能调各应用的音量）。

### 我笔记本的扬声器听着不对劲 {#my-laptop-speakers-sound-off}

在某些笔记本上，Omarchy 会自动应用一套扬声器调音，用来校正内置扬声器的频响。`omarchy audio tuning status` 会告诉你这台机器上是否有调音在生效，而 `omarchy audio tuning off` 可以关掉它 —— 如果你更想听扬声器的原始声音的话。

### 为什么我的密码没法登录或 sudo？ {#why-cant-i-login-or-sudo-with-my-password}

你多半是输错太多次被锁了。如果这发生在锁屏上，可以按 `CTRL + ALT + F2` 开一个新的 TTY，用 root 登录，然后运行 `faillock --reset --user [your-username]`。那会重置锁定，之后就好了。

### 为什么 1Password SSH Agent / CLI 的授权提示不出现？ {#why-isnt-my-1password-authorization-prompts-appearing}

这可能有两个原因：

要让那个丰富的授权提示出现，必须打开 Settings > Advanced > Use Hardware Acceleration。_注意：这需要重启才会开始生效。_

 ![troubleshooting-1password](images/troubleshooting-1password.webp)

另一个原因是：如果你开机之后还没启动过 1Password，提示就不会出现。
