# 终端

[Foot](https://codeberg.org/dnkl/foot) 是 Omarchy 的默认终端。它快、轻量，连老机器都兼容。不过它不支持原生的标签页和分屏。

如果你用 Tmux，可能并不在意这点；如果不用，我们也完整支持 _Alacritty_、_Ghostty_ 和 _Kitty_ 作为备选。在 Omarchy Menu 的 _Install > Terminal_ 下挑你喜欢的。

用 `Super + Return` 启动一个新终端。（这个绑定会自动指向你通过 _Install > Terminal_ 装的那个终端，而你可以在 _Setup > Defaults > Terminal_ 下在已安装的终端之间切换。）

## Tmux

不管你用什么终端，Tmux 都能提供一套统一、可编程的接口来管理窗格（pane）、窗口（也就是标签页）和可恢复的会话。它甚至在远程主机上也能用，所以你 SSH 进服务器时，可以沿用同一套做法。

用 `Super + Alt + Return` 在一个全新终端里开一个 Tmux 会话。因为 Tmux 是常驻进程，就算你关掉那个终端，会话照样能恢复。按 `Ctrl + Space`（也就是前缀键）再按 `s`，就能看到你所有活跃的会话。

Omarchy 出厂带一套人体工学优化过的 Tmux 配置，其中有不少键位要学，所以[速查表](07-hotkeys.md#tmux)最好随手放着。

## Tmux 布局函数

因为 Tmux 可编程，我们可以用函数来创建布局。Omarchy 内置了四个针对常见开发场景的函数。

`tdl [agent]` 启动一个类 IDE 的三分屏界面：左边是 `$EDITOR`，右边是你选的 AI agent（比如 `c` 表示 opencode，`cx` 表示 Claude，`codex` 表示 OpenAI），底部是一个终端。

所以 `tdl c` 会得到这个（或者直接用 `ic`）：

 ![tmux-tdl](images/tmux-tdl.webp)

你也可以用 `tdl c cx` 同时开两个 agent（opencode + claude）（或者直接用 `icx`）：

 ![tmux-tdl2](images/tmux-tdl2.webp)

还有 `tds`，它开一个四宫格：左上是编辑器，右上是实时 diff 监视器，左下是终端，右下是 opencode。

你还可以用 `tdlm [agent]` 为当前目录下的每一个子目录都开一套这样的布局，然后用 `alt + 1/2/3/4/5/...` 在它们之间切换：

 ![tmux-tdlm](images/tmux-tdlm.webp)

最后，你可以用 `tsl [panes] [command]` 启动一群 agent。比如 `tsl 4 c` 会给你一个四宫格的 opencode agent 阵列：

 ![tmux-tsl](images/tmux-tsl.webp)
