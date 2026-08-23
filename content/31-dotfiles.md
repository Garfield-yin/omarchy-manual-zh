# Dotfiles

Omarchy 主要通过所谓的 dotfiles 来配置，它们位于 `~/.config`。那些是属于你的文件，用来放你的改动。而 `/usr/share/omarchy` 里的文件属于 Omarchy 自己，你不该去动。如果你需要改 `/usr/share/omarchy` 里的什么东西，正确做法是在 `~/.config` 里覆盖对应的值。

关键配置可以直接从 Omarchy Menu（`Super + Space`）里编辑，比如 _Setup > Monitors_、_Setup > Keybindings_、_Setup > Input_，以及 _Setup > Config > [文件]_。这样操作时，任何在配置改动后需要重启的进程，都会在你退出编辑器后自动重启（默认编辑器是 Neovim —— 记得 `:wq`！—— 但你可以通过 _Setup > Defaults > Editor_ 换掉）。

下面是 `~/.config` 里的关键文件以及它们各自管什么：

| 文件                  | 用途              |
| ----------------------- | --------------------- |
| `~/.config/hypr/hyprland.lua` | Hyprland 主配置。加载 Omarchy 默认值，以及下面那些你的覆盖文件。[进一步了解 Hyprland 配置](https://wiki.hypr.land/Configuring/)。  |
| `~/.config/hypr/bindings.lua` | 你自己的键位绑定，以及对默认值的覆盖。 |
| `~/.config/hypr/monitors.lua` | 控制你的显示器、分辨率和位置。 |
| `~/.config/hypr/input.lua` | 控制你的键盘布局、鼠标和触控板设置。 |
| `~/.config/hypr/looknfeel.lua` | 控制间距、边框、动画以及其余外观。 |
| `~/.config/hypr/autostart.lua` | 控制随会话启动的额外进程。 |
| `~/.config/omarchy/shell.json` | 控制 Omarchy shell：顶栏位置、布局和组件，外加屏保、锁屏与空闲计时。 |
| `~/.config/foot/foot.ini` | 控制你的终端（默认是 foot）。 |
| `~/.XCompose` | 定义你的快捷 emoji 和姓名/邮箱自动补全。改完记得运行 `omarchy-restart-xcompose`。 |

如果你为了调校自己的环境改了很多东西，把这些 dotfiles 都备份起来是个好主意。[Stow 是个很好的办法](https://www.youtube.com/watch?v=NoFiYOqnC4o)。

### 让你自己的应用随会话启动 {#starting-your-own-apps-with-the-session}

如果你想让某个东西在每次登录时都跑起来 —— 一个同步守护进程、一个聊天应用、你自己的脚本 —— 把它放进 `~/.config/hypr/autostart.lua`：

```lua
o.launch_on_start("my-service")
```

这会把该命令作为会话的一部分启动，所以你退出登录时它能被妥善清理掉。

### 在系统事件上运行脚本 {#running-scripts-on-system-events}

Omarchy 会在若干时刻触发钩子，你可以把自己的脚本挂上去。它们放在 `~/.config/omarchy/hooks/<event>.d/`，每个事件一个目录，目录里每个可执行文件都会在事件发生时运行：

| 事件 | 触发时机 |
| ----- | ------------ |
| `post-boot` | 桌面刚启动之后 |
| `post-update` | `omarchy update` 期间，软件包和 migration 之后 |
| `pre-refresh-pacman` | `omarchy refresh pacman` 重新同步包配置之前 |
| `theme-set` | 主题变更之后（主题名在 `$1` 里） |
| `font-set` | 字体变更之后（字体名在 `$1` 里） |
| `battery-low` | 电量偏低时（百分比在 `$1` 里） |

这些目录里都已经放了一个 `.sample` 文件，展示钩子的形态 —— 把名字里的 `.sample` 去掉就能让它生效。要装一个你写在别处的脚本，用 `omarchy hook install post-boot ~/my-hook`，它会把脚本拷进去并加上可执行权限。

### 添加你自己的菜单项 {#adding-your-own-menu-entries}

Omarchy Menu（`Super + Space`）可以通过编辑 `~/.config/omarchy/extensions/omarchy-menu.jsonc` 加入你自己的条目。条目以带点的 id 为键，而这个 id 决定了它在树里的位置，所以 `personal` 出现在根菜单上，`personal.notes` 则出现在它里面：

```jsonc
"personal": {"icon":"","label":"Personal"},
"personal.notes": {"icon":"󰎞","label":"Notes","action":"omarchy-launch-editor ~/notes"},
```

复用一个已有的 id，则是覆盖那一条而不是新增。这个文件出厂时用注释写好了全部可用字段的说明。

### 添加你自己的 shell 导出、函数和别名 {#adding-your-own-shell-exports-functions-and-aliases}

Omarchy 自带了一堆顺手的别名和有用的函数，但想加自己的是非常常见的需求。别名、函数和 export 都应该加在 `~/.bashrc` 里。这个文件在更新时不会被覆盖。如果你想改 Omarchy 的任何默认值，也可以安全地写在这儿。

### 修改 Omarchy 的内部文件 {#changing-internal-omarchy-files}

听着，这是你的电脑，你想怎么折腾都行，但我建议不要直接改 `/usr/share/omarchy` 里的文件。它们属于 Omarchy 的 pacman 包，所以你的改动在下次更新时会被直接覆盖掉。更好的做法是在 `~/.config/*` 目录里覆盖那些你不喜欢的默认值。

用这种方式你几乎可以改任何东西，比如默认键位绑定。只要编辑 `~/.config/hypr/bindings.lua`，比如把 [Obsidian](https://obsidian.md/) 换成 [Joplin](https://joplinapp.org/)（用 `omarchy-pkg-add joplin-bin` 安装）：

```
hl.unbind("SUPER + SHIFT + O")
o.bind("SUPER + SHIFT + O", "Joplin", "joplin-desktop")
```

如果你非要动 Omarchy 的内部文件，那就通过 _Update > Channel > Dev_ 切到 dev 通道。那会把 Omarchy 链到 `~/omarchy` 里源码的 git 检出，你想怎么改就怎么改。这儿没人拦着你！

### 重置任何改动 {#resetting-any-changes}

如果你把配置搞得一团糟，随时可以通过 Omarchy Menu 的 _Update > Config_ 把它们恢复成默认值。或者运行 `omarchy reinstall configs` 把一切重置。
