# 从 Mac 或 Windows 迁移过来

如果你在 macOS 或 Windows 上待了好些年，你的手指记得一百件你的大脑早已忘了自己学过的事。这一章就是那层翻译：那些本能在 Omarchy 里对应到哪里。功能本身在别的章节里有详细讲解 —— 这里只是一张地图。

### Super 是一切的中心

你围绕 Cmd 键或 Windows 键建立起来的全部肌肉记忆，都转移到一个键上：Super。也就是 PC 键盘上的 Windows 键，它是 Omarchy 里几乎每一个快捷键的锚点。

你按 Spotlight、Raycast 或开始菜单的那个条件反射，现在变成 `Super + Space`。它打开 Omarchy Menu —— 启动应用、修改设置、安装软件、截屏，几乎什么都能干。开始打字就能筛选。另外还有一个只列应用的菜单，在 `Super + Alt + Space`。见[导航](04-navigation.md)。

### 没有 Dock，也没有桌面图标

没有什么可点着启动程序，桌面上也没有图标要整理。应用从快捷键启动（`Super + Return` 开终端，`Super + Shift + Return` 开浏览器，`Super + K` 列出所有已绑定的），或者从菜单启动。唯一常驻的界面元素是[顶栏](05-the-top-bar.md)，它接管了你以前依赖的菜单栏、系统托盘和通知中心 —— 而且上面几乎每个组件在左键、右键、中键点击下都有各自的动作。

### 窗口自己会安置自己

最大的思维转变：你不再拖动窗口，也不再把它们吸附到屏幕的一半。打开一个窗口，它占满整屏。再打开一个，它们平分屏幕。你永远不必从另一个窗口底下把某个窗口捞出来，因为窗口根本不重叠。

真的需要一个浮动窗口时，`Super + T` 可以把当前窗口切出 tiling（再按切回去）。但请先认真给平铺一次机会 —— 那是整套东西的核心。[导航](04-navigation.md)那一章会带你走一遍。

工作区（workspace）会让你觉得眼熟：它就是 macOS 的 Spaces 或 Windows 的虚拟桌面，区别是你这回真的会去用，因为 `Super + 1/2/3/4` 直接跳过去，`Super + Shift + 1/2/3/4` 把当前窗口丢过去。没有动画延迟，就是瞬间切换。这也意味着，如果你以前习惯多显示器，现在可能压根不需要了。

### 复制粘贴就是能用

在 Mac 上你哪儿都能 Cmd + C。在 Windows 上你哪儿都能 Ctrl + C —— 除了终端，在那儿它会杀掉你的程序。Omarchy 给你 `Super + C`、`Super + X` 和 `Super + V`，而且它们在任何地方都管用，终端也包括在内。不用为 shell 单独养一套反射。

Windows 用户注意：你的 Win + V 剪贴板历史现在在 `Super + Ctrl + V`，而且它不只存文字，还存图片。见[统一剪贴板与历史](08-unified-clipboard-history.md)。

### 对照表

| 你想用的 | 在 Omarchy 里 |
| ------------- | ---------- |
| Spotlight / Raycast / 开始菜单 | `Super + Space` —— Omarchy Menu |
| AirDrop | LocalSend，`Super + Ctrl + S` —— 见 [GUI 应用](22-guis.md) |
| Cmd + Shift + 4 / Win + Shift + S | `Print Screen` —— 见[截图与录屏](12-screenshots-recording.md) |
| 通知中心 | 通知历史，`Super + Shift + Alt + ,` |
| Time Machine（针对系统） | 每次更新自动创建的[系统快照](47-system-snapshots.md) |
| App Store / 下载安装包 | 菜单里的 _Install_，或者 `omarchy pkg add` —— 见[其他软件包](29-other-packages.md) |
| 系统设置 / 控制面板 | 菜单里的 _Setup_，它编辑的是纯文本配置文件 —— 见 [dotfiles](31-dotfiles.md) |

### 有些地方是真的不一样

很多设置存在你要动手编辑的文本文件里，而不是点来点去的面板里。这听着像原始社会，直到你意识到：这意味着每一处调整都看得见、能复制到下一台机器上、能纳入版本控制。_Setup_ 菜单会把你直接送到对应的文件里，改完后该重启什么它就重启什么。

更新走一条命令 —— _Update > Omarchy_ —— 它会更新 Omarchy 自身以及系统上的每一个软件包，并在动手前先拍一份快照。不会再有一堆各自为政的更新器随机跳出来烦你。见[更新](30-updates.md)。

软件来自包管理器，而不是下载来的安装程序。

还有，当你关掉一个窗口，程序是真的退出了。不存在 macOS 那种没有窗口却还在后台吊着的中间态。`Super + W` —— 或者 `Super + Q`，如果你带来的手指记忆是那个 —— 意思就是没了。

### 在 Mac 硬件上

Omarchy 在 Intel Mac 上跑得不错 —— 见 [Mac 支持](44-mac-support.md)。键盘这块也很友好：Omarchy 不做任何重映射，而 Linux 把 Command 键当作 Super，所以 Super 就待在 Cmd 一直以来的位置上。你的拇指察觉不到搬家。

### 给它两周时间

这些本能转移得比你以为的要快。把[快捷键](07-hotkeys.md)那一章通读一遍，之后每当你想不起某个绑定，就按 `Super + K` —— 它会把全部快捷键摆给你看。那是唯一一个你真的需要背下来的快捷键。
