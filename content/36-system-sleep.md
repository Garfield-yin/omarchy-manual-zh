# 系统睡眠

Omarchy 默认启用挂起（suspend）和休眠（hibernation），但如果它们在你的机器上有问题，你可以把它们关掉。

### 电源配置 {#power-profiles}

在笔记本上，Omarchy 会为「接电源」和「用电池」分别记住你的电源配置，并在你插拔电源时自动切换。开箱状态下这意味着：接电源用 performance，用电池用 balanced。

用 `omarchy powerprofiles list` 可以看你的机器提供哪些配置，用 `omarchy powerprofiles set autodetect power-saver` 为你当前所处的状态设置想要的那个。想在不拔电源的情况下设置另一个状态，就直接指名：`omarchy powerprofiles set battery power-saver`。你选的是什么，下次进入那个状态时拿到的就是什么。

### 开关挂起 {#toggle-suspend}

在终端运行 `omarchy toggle suspend` 来开关挂起。它做的只是在 _System_（或 `Super + Esc`）下显示/隐藏这个选项，然后你就可以看看它在你的系统上是否稳定可用。如果不行，用同一条命令再把它藏起来。

### 开关休眠 {#toggle-hibernation}

在终端运行 `omarchy hibernation setup` 来配置休眠。休眠会在你的启动盘上创建一个与物理内存等大的 /swap 子卷，所以请确保你有足够富余的空间。在一台 32GB 内存的机器上，你始终需要为这个卷留出 32GB 以上。休眠还要求使用默认的 Limine 引导程序。

配置好之后，你会在 _System_（或 `Super + Esc`）下看到休眠选项，然后就可以看看它在你的系统上是否稳定可用。如果不行，运行 `omarchy hibernation remove` 再把它撤掉。
