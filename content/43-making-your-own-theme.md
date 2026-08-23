# 自己做主题

你可以把自己的主题放进 `~/.config/omarchy/themes`。复制一个现成的作为基底（去 `/usr/share/omarchy/themes` 里找），然后随心所欲地改。只要你的主题在那个文件夹里，它就会出现在主题选择菜单中。

你主要要动的文件是 `colors.toml`。它定义了一组颜色，随后会被用来为终端（Foot/Alacritty/Ghostty/Kitty）、btop、Chromium、Hyprland、Neovim、Helix、VSCode、Obsidian 以及整个 Omarchy shell（顶栏、菜单、通知、OSD 和锁屏）生成各自的配置。

你也可以用内置的 Aether 应用，通过一个漂亮的图形界面来玩颜色、找背景图，从而创建新主题。用 `Super + Alt + Space` 从应用菜单启动它即可。

### 已安装的主题可以包含什么 {#what-an-installed-theme-can-contain}

你自己在 `~/.config/omarchy/themes` 里写的主题，想放什么就放什么 —— 那是你的机器、你的文件，Omarchy 会把它们全部应用上。

而你用 `omarchy theme install` 从别人仓库装来的主题，会保留所有跟颜色有关的东西，并丢掉少数几个会在你机器上运行代码的文件：任何 `.lua` 文件、终端配置（`alacritty.toml`、`foot.ini`、`ghostty.conf`、`kitty.conf`），以及 `vscode.json`。主题里的 `hyprland.lua` 是你的合成器在登录时运行的 Lua 代码，终端配置指定你的终端要启动哪个程序，而 `vscode.json` 指定要安装哪个 VSCode 扩展。装别人的主题应该改变你桌面的样子，而绝不该改变它运行什么。

其余一切仍然完全按照主题作者写的那样生效 —— `btop.theme`、`chromium.theme`、`helix.toml`、`icons.theme`、`shell.toml`、背景图和预览图统统保留。只有那些被丢掉的部分，会在你的机器上从 `colors.toml` 重新生成。

Omarchy 靠「主题里面有没有自己的 git 仓库」来区分这两类，而那正是 `omarchy theme install` 克隆之后留下的东西。所以你自己写的主题依然是你的，从网上拉来的主题则只剩颜色。

### 浅色模式 {#light-mode}

如果你在做浅色主题，在 `colors.toml` 顶部设置 `mode = "light"`。这样它就会自动为所有应用配上浅色模式。（旧办法 —— 在主题根目录放一个名为 `light.mode` 的空文件 —— 现在仍然有效。）

### 图标配色 {#icon-colors}

如果你想让文件管理器的图标和你的主题配色一致，加一个名为 `icons.theme` 的文件，写上你想用的图标集名称。默认可选的有：`Yaru Yaru-blue Yaru-dark Yaru-magenta Yaru-olive Yaru-prussiangreen Yaru-purple Yaru-red Yaru-sage Yaru-wartybrown Yaru-yellow`。

### 解锁画面图片 {#unlock-image}

提供了 `unlock.png` 和 `preview-unlock.png` 的主题，会被列在 _Style > Unlock_ 下。你的 `unlock.png` 最好是一张透明背景的 png。预览图可以用 `omarchy plymouth preview` 生成。

### 给 Omarchy 没覆盖的应用做主题 {#theming-apps-omarchy-doesnt-cover}

如果你用的某个应用不在上面那个列表里，你可以用模板教会 Omarchy 给它上主题。在 `~/.config/omarchy/themed/` 里放一个文件，名字取它要生成的那个配置文件名再加上 `.tpl` 后缀，然后用 `{{ background }}`、`{{ foreground }}`、`{{ accent }}`、`{{ red }}`、`{{ color0 }}` 到 `{{ color15 }}` 以及调色板的其余部分作为占位符来写这份配置。每次你切换主题，这个文件都会用该主题的颜色重新生成。

那个文件夹里有一份注释详尽的 `alacritty.toml.tpl.sample` 可供参考 —— 它列出了你能用的每一个变量，以及针对那些要求颜色不带 `#`、或者要十进制 RGB 的应用所提供的 `_strip` 和 `_rgb` 修饰符。你的模板优先级高于 Omarchy 自带的，所以你也可以用这个办法覆盖某个内置应用的上色方式。

### 分发你的主题 {#distributing-your-theme}

如果你想把主题分发给别人用，需要把它放到一个公开的 git 服务器上，比如 GitHub。之后大家就能用 Omarchy Menu 的 _Install > Style > Theme_ 通过那个 URL 安装。建议你遵循 `omarchy-[themename]-theme` 的命名约定，这样安装之后主题在选择菜单里会正确地显示为 `[themename]`。

记住：一旦是从仓库安装的，它附带的任何 `.lua`、终端配置或 `vscode.json` 都会被丢弃，所以别把主题建立在这些东西之上。

想把你的主题加进[额外主题页面](https://omarchy.org/themes/)，可以给 [omarchy-site 仓库](https://github.com/omacom-io/omarchy-site)发一个 pull request。
