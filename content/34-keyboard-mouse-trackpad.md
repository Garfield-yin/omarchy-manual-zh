# 键盘、鼠标与触控板

Hyprland 允许你非常细致地配置所有输入设备。你可以把键盘重复速度调到飞快，也可以让触控板使用自然滚动。这一切都在 `~/.config/hypr/input.lua` 里改，你也可以通过 Omarchy Menu（`Super + Space`）的 _Setup > Input_ 到达那里。你在那儿设置的任何东西都会覆盖 Omarchy 的默认值。

举个例子：

```lua
hl.config({
  input = {
    -- Use multiple keyboard layouts and switch between them with Left Alt + Right Alt
    kb_layout = "us,dk",
    kb_options = "compose:caps,shift:both_capslock_cancel,grp:alts_toggle",

    -- Change speed of keyboard repeat
    repeat_rate = 40,
    repeat_delay = 600,

    -- Increase sensitivity for mouse/trackpad (default: 0)
    sensitivity = 0.35,

    touchpad = {
      -- Use natural (inverse) scrolling
      natural_scroll = true,

      -- Use two-finger clicks for right-click instead of lower-right corner
      clickfinger_behavior = true,

      -- Control the speed of your scrolling
      scroll_factor = 0.3,
    },
  },
})

-- Scroll faster in the terminal
o.window("(Alacritty|kitty|foot)", { scroll_touchpad = 1.5 })
```

你可以在 Hyprland wiki 上[查看全部输入选项](https://wiki.hypr.land/Configuring/Basics/Variables/#input)。

Omarchy 默认把 CapsLock 用作 compose 键，供[快捷 emoji](07-hotkeys.md#quick-emojis) 和[其他补全](07-hotkeys.md#quick-completions)使用。如果你更希望 CapsLock 就是大写锁定，那就改 `kb_options` 里的 `compose:caps`，把 compose 键挪到别处。比如下面这样把 compose 键挪到右 Alt：

```lua
hl.config({
  input = {
    kb_options = "compose:ralt",
  },
})
```

### 触控板手势 {#trackpad-gestures}

你也可以打开[触控板手势](https://wiki.hypr.land/Configuring/Advanced-and-Cool/Gestures/)，比如三指横扫切换工作区：

```lua
hl.gesture({ fingers = 3, direction = "horizontal", action = "workspace" })
```

在配备触感触控板的 Dell XPS 笔记本上，你还可以在 _Trigger > Hardware > Touchpad Haptics_ 下把点击力度设为低、中或高。

### 输入中文、日文及其他语言 {#typing-in-chinese-japanese-and-other-languages}

Omarchy 在每个会话里都运行 [fcitx5](https://fcitx-im.org/) 输入法框架 —— CapsLock 的 compose 序列靠的就是它。这意味着非拉丁文字输入的管线已经就位：用 `omarchy pkg add` 装一个输入引擎，比如 `fcitx5-mozc`（日文）或 `fcitx5-chinese-addons`（中文），再装上 `fcitx5-configtool`，用它把引擎加进你的输入法列表并设置切换用的按键。

### 把 ALT 当作 SUPER {#use-alt-as-super}

在某些键盘上，用主 meta 键（Windows/cmd 键）当 SUPER 并不顺手。你可以用下面这个改动把它换成 ALT：

```lua
hl.config({
  input = {
    kb_options = "compose:caps,shift:both_capslock_cancel,altwin:swap_alt_win",
  },
})
```
