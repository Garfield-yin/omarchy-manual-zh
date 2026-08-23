# Shell 函数

Omarchy 带了一组 shell 函数，用来简化常见任务，并把那些啰嗦的参数调用包起来。

## 压缩

- `compress [file/dir]`：从文件/目录创建 tar.gz 归档。
- `decompress [file.tar.gz]`：解开 tar.gz 文件。

## 驱动器

- `iso2sd [image.iso]`：用指定的 iso 文件在 SD 卡上做一个可启动盘，驱动器交互式选择。
- `format-drive [device] [name]`：把整块磁盘格式化成单个 exFAT 分区（Windows 和 macOS 上也能用）。不带参数运行可以看到可用的驱动器。小心操作！

## 开发布局

给 tmux 用的即开即用多窗格开发布局：

- `tdl [ai]`：创建一个 Tmux Dev Layout，含编辑器、一个 AI agent 和一个终端。用 agent 别名，比如 `tdl c` 对应 opencode，`tdl cx` 对应 Claude Code；也可以传第二个 agent 同时跑两个，比如 `tdl c cx`。
- `tds`：创建一个 Tmux Dev Square，含编辑器、diff 监视（通过 `hunk diff --watch`）、终端和 opencode。
- `tdlm [ai]`：为当前目录下的每个子目录各创建一个 `tdl` 窗口。
- `tsl [count] [command]`：创建一群平铺成网格的窗格，全都跑同一条命令（很适合 AI agent）。

同样的布局在 Herdr 下对应 `hdl`、`hds`、`hdlm` 和 `hsl`。

## Git worktree

- `ga [branch]`：在当前仓库旁边创建一个新的 worktree 和分支，并跳进去。
- `gd`：移除当前 worktree 及其分支（会先请你确认）。

## Rsync 监视器

- `rsw [source] [destination]`：启动一个后台监视器，只要有变动就把 source rsync 到 destination。destination 可以是远程主机，比如 `rsw ~/Work/app nyc-dev:Work/app`。
- `lsw`：列出所有活跃的监视器。
- `dsw`：停止所有活跃的监视器。

## SSH 端口转发

非常适合针对远程机器做 Web 开发，同时享受 localhost 的安全上下文（secure context）特权。

- `fip`：通过 SSH 把远程主机上的一个或多个端口转发到本地。
- `dip`：断开一个或多个已转发的端口。
- `lip`：列出所有活跃的 SSH 端口转发。

比如你在一台可通过 `nyc-dev` 访问的机器上把 dev server 跑在 `3000` 端口，那么运行 `fip nyc-dev 3000` 转发该端口后，`localhost:3000` 实际到达的就是 `nyc-dev:3000`，而且不需要 SSL 证书就能建立起测试 WebSocket 之类所需的安全上下文。

## SSH 重连

`ssh` 本身也被包在一个函数里：当连接在远程 tmux、Herdr 或编辑器占据终端时断掉，它会清理终端；而当交互式会话掉线时，它会自动重连（Ctrl-C 可以中止重试循环）。
