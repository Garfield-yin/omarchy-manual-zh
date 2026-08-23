# Omarchy CLI

Omarchy 通常是通过快捷键和 Omarchy Menu（`Super + Space`）来操控的。但你也可以用 `omarchy` 命令行工具来控制它。当你让 AI agent 陪你一起做定制或配置时，这一点尤其有用。

这个 CLI 能访问菜单及其他途径所用到的全部内部工具。在终端里运行 `omarchy` 就能看到所有可用的东西。

大概长这样：

```
~ ❯ omarchy
Omarchy command center

Usage:
  omarchy <command> [args...]
  omarchy commands [--all] [--json] [--check]
  omarchy <group> --help
  omarchy <group> <command> --help

Common commands:
  omarchy update              Update Omarchy and system packages
  omarchy theme list          List available themes
  omarchy theme set <name>    Apply a theme
  omarchy font list           List available fonts
  omarchy screenshot          Take a screenshot
  omarchy debug               Print debugging information

Groups:
  agent          AI coding agent usage data
  audio          Audio input and output controls
  bar            Omarchy shell bar layout and settings
  battery        Battery status helpers
  bluetooth      Bluetooth device controls
  branch         Omarchy git branch management
  branding       About and screensaver branding
  brightness     Display and keyboard brightness
  capture        Screenshots and screen recording
  channel        Omarchy release channel management
  clipboard      Clipboard helpers
  cmd            Command and shortcut helpers
  config         System configuration helpers
  debug          Diagnostics and support logs
  ...
```

每个分组还能再往下深入：

```
~ ❯ omarchy capture
Capture commands — Screenshots and screen recording:
  omarchy capture qr                                                                                                                                                                                                       Decode a QR code from a screenshot region
  omarchy capture screenrecording [--fullscreen] [--with-desktop-audio] [--with-microphone-audio] [--with-webcam] [--webcam-device=<device>] [--webcam-size=<small|medium|large>] [--resolution=<size>] [--stop-recording]  Start or stop screen recording
  omarchy capture screenrecording with webcam                                                                                                                                                                              Pick a webcam and start a screen recording with it
  omarchy capture screenshot [smart|region|windows|fullscreen] [slurp|copy|save] [--editor=<name>]                                                                                                                         Take a screenshot
  omarchy capture text                                                                                                                                                                                                     Extract text from a screenshot region with OCR
  omarchy capture webcam resize <smaller|larger|reset|small|medium|large>                                                                                                                                                  Resize the active webcam recording overlay
```

每条命令也都接受 `--help`，无论你问的是整个分组（`omarchy capture --help`）还是单条命令（`omarchy capture screenshot --help`）。

### 从终端打开菜单 {#opening-the-menu-from-the-terminal}

Omarchy Menu 同样是可脚本化的，这对你自己写键位绑定很方便。`omarchy menu` 从根节点打开它，而你可以通过命名直接跳到树里的任意位置：`omarchy menu summon style.theme` 直达主题选择器，`omarchy menu toggle system` 打开系统菜单（如果已经开着则关掉），`omarchy menu close` 把它收起来。
