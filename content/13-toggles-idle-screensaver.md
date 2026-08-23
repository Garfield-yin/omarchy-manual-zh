# 开关、空闲与屏保

你每天要改的东西里，有很多其实算不上「设置」，而是一种模式：开一小时再关掉。加班到深夜时的夜灯、演示时的勿扰、看视频时的保持唤醒。Omarchy 把这些叫做 toggle（开关），它们的用法完全一致 —— 一个快捷键、一个菜单项、一条命令，拨的都是同一个开关。

### 开关菜单 {#the-toggle-menu}

`Super + Ctrl + O` 直接打开 _Trigger > Toggle_，你也可以从 Omarchy Menu（`Super + Space`）一路走过去。那个列表里的每一项都是一个你可以随手拨动、不必操心状态存在哪儿的开关。

在终端里，同样这些开关是 `omarchy toggle <thing>`。单独运行 `omarchy toggle` 可以看到整组。

| 开关 | 快捷键 | 命令 |
| ------ | ------ | ------- |
| 夜灯 | `Super + Ctrl + N` | `omarchy toggle nightlight` |
| 通知静音 | `Super + Ctrl + ,` | `omarchy toggle notification silencing` |
| 保持唤醒（不空闲锁屏） | `Super + Ctrl + I` | `omarchy toggle idle` |
| 崩溃捕获 | — | `omarchy toggle crash-capture` |
| 屏保 | — | `omarchy toggle screensaver` |
| 顶栏 | `Super + Shift + Space` | `omarchy toggle bar` |
| 触控板 | `XF86TouchpadToggle` | `omarchy toggle touchpad` |
| 触摸屏 | — | `omarchy toggle touchscreen` |
| 挂起 | — | `omarchy toggle suspend` |
| 混合 GPU | — | `omarchy toggle hybrid gpu` |

触控板、触摸屏和混合 GPU 这几个开关在 _Trigger > Hardware_（`Super + Ctrl + H`）下，而不在 Toggle 下，因为它们只在你确实有那种硬件时才出现。触控板和触摸屏的设置能挺过 Hyprland 重载 —— 禁用状态会被写回成一个小 Lua 文件，Hyprland 启动时会加载它。

Toggle 菜单里还带了几样东西，它们不是 `omarchy toggle` 命令，但行为一致：顶栏里的电量百分比、工作区布局（`Super + L`）、窗口间距（`Super + Shift + Backspace`），以及单窗口方形比例（`Super + Ctrl + Backspace`）。

这些大多只是 `~/.local/state/omarchy/toggles/` 下的一个标记文件。如果你想在脚本里根据某个开关分支，`omarchy-toggle-enabled` 会给你一个退出码，省得你自己去翻：

```bash
omarchy-toggle-enabled screensaver-off && echo "screensaver is off"
```

这些标记是以「关闭状态」命名的 —— `screensaver-off`、`suspend-off`、`bar-off` —— 所以它们存在就意味着该功能被禁用了。

### 顶栏里的指示器 {#indicators-in-the-bar}

某个模式开启时，顶栏中部时钟旁边会出现一个小图标。那是指示器组件，它涵盖听写、录屏、待触发的提醒、夜灯、勿扰和保持唤醒。

未激活的指示器是隐藏的。把鼠标移到它们附近，它们会以暗淡的形态淡入，这样你不用知道快捷键也能点开某一个。点击已激活的则关掉它。如果你希望它们始终全部可见，在 `~/.config/omarchy/shell.json` 里给 `omarchy.indicators` 条目设置 `alwaysShow` 为 `true` —— 顶栏组件如何配置见[顶栏](05-the-top-bar.md)。

### 夜灯 {#night-light}

`Super + Ctrl + N` 把屏幕暖到 4000K，再按一次回到 6500K。它由 hyprsunset 驱动，如果没在跑，这个开关会替你启动它。

hyprsunset 默认对你的屏幕不做任何事。`~/.config/hypr/hyprsunset.conf` 出厂时带的是一个恒等配置，正是为了让显示器在你主动要求变暖之前保持原样。如果你更希望它按时间自动切换，把那段换成一个时间配置：

```
profile {
    time = 20:00
    temperature = 4000
}
```

然后把 `o.launch_on_start("hyprsunset")` 加进 `~/.config/hypr/autostart.lua`，让 hyprsunset 在登录时启动。开关用的那对 4000K/6500K 是写死的，所以想要别的色温就得改配置文件。

### 勿扰 {#do-not-disturb}

`Super + Ctrl + ,` 让通知静音。开启期间不会弹出任何提示条，顶栏上会有一个划掉的铃铛指示器，提醒你桌面为什么突然安静了。

不过什么都不会丢。被静音的通知会被直接写进通知历史，而这正是你回来之后想知道「错过了什么」时需要的那份记录。用 `Super + Shift + Alt + ,` 打开它。通知机制的其余部分见[速报](10-notices.md)。

有两类消息仍然会穿透：Omarchy 自己针对你刚做的事发出的确认提示（「主题已更换」「截图已保存」），以及从命令行发出的紧急告警。那些把所有消息都标成紧急、硬要挤到你面前的聊天应用不算数。

### 空闲 {#idle}

空闲行为归 Omarchy shell 管，计时写在 `~/.config/omarchy/shell.json` 顶层的 `idle` 块里：

```json
{
  "version": 1,
  "idle": {
    "screensaver": 150,
    "lock": 300
  }
}
```

两个数字都是从你进入空闲那一刻算起的秒数 —— 不是彼此相对的。所以按默认值，屏保在两分半后出现，锁屏在五分钟时接管，无论屏保有没有跑过。保存文件后 shell 会立刻采用新的计时。

如果你在锁屏时限之前把屏保退掉了，那算作活动，待执行的锁屏会被取消。你不会因为瞥了一眼机器就被锁在外面。

要彻底关掉空闲锁屏，`Super + Ctrl + I` —— 或者 `omarchy toggle idle` —— 会打开「保持唤醒」，顶栏上会出现咖啡杯指示器。要做长时间演示、或者想盯着一次构建跑完之前，按的就是它。再按一次恢复正常。如果脚本里需要，`omarchy toggle idle status` 会以 JSON 打印当前状态。

这一节讲的是锁屏和屏保，不是电源。挂起和休眠有各自的配置，见[系统睡眠](36-system-sleep.md)。

### 屏保 {#the-screensaver}

Omarchy 的屏保是跑着随机文字特效的 ASCII 艺术，每块显示器一份。按任意键或移动鼠标即可退出。

你可以从 _System > Screensaver_（`Super + Esc`）随时启动它，就算你关掉了空闲屏保，这样也能强制唤出。默认没有绑定快捷键。

`omarchy toggle screensaver` 关掉的是空闲触发的那个，适合你想从工作状态直接进锁屏的情况。它需要一个它知道怎么配置的终端 —— Alacritty、Foot、Ghostty 或 Kitty —— 如果你的默认终端是别的，它会告诉你。

它画的 logo 你可以换，在 _Style > Screensaver_ 下。上传一个 png 或 svg，Omarchy 会把它转成 ASCII。见[品牌定制](41-branding.md)。

### 锁屏 {#the-lock-screen}

`Super + Ctrl + L` 锁定机器。这会运行 Omarchy shell 的锁屏，把显示器熄掉，把你的键盘布局重置成第一个（免得你用错字母表输密码），并且 —— 如果 1Password 在运行 —— 顺手把它也锁上。

锁屏接受密码，也接受指纹（在你设置好之后）。这一点以及其他认证方式，见[硬件认证](37-hardware-authentication.md)。
