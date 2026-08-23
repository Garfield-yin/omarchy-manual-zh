# Neovim

[Neovim](https://neovim.io/) 是 [vi 编辑器](<https://en.wikipedia.org/wiki/Vi_(text_editor)>)的现代实现 —— 原版是 Bill Joy 早在 1976 年做出来的。它是一个模态编辑器，插入模式和命令模式是分开的；而一旦你哪怕只学会那套深不见底的按键命令集中的一小部分，它也称得上是一种超能力。但学习曲线确实相当陡！

如果你对 vim 式编辑完全陌生，我推荐你看 YouTube 上 [ThePrimeagen 的 Vim As Your Editor 系列](https://www.youtube.com/watch?v=X6AR2RMB5tE&list=PLm323Lc7iSW_wuxqmKx_xxNtJC_hJbQ7R)。那会教你基础。只是要有心理准备：和更主流的那些编辑器不同，vim 要达到基本熟练需要更长时间。但一旦达到了，回报也更大。

Neovim 基本上是可以无限配置的。真想折腾的话，你可以从零写一套自己的 Neovim 配置。[Typecraft 有一门从零搭建 Neovim 的好课](https://www.youtube.com/watch?v=zHTeCSVAFNY)，[ThePrimeagen 也有一份](https://www.youtube.com/watch?v=w7i4amO_zaE)。

不过 Omarchy 出厂就带了一套完整的 Neovim 配置 —— `omarchy-nvim` 包 —— 经过精心调校，用来展示开箱即用能达到的最好状态。你一行配置都不用写！它构建在 [LazyVim](https://www.lazyvim.org/) 之上，那是一套 Neovim 插件与配置的发行版。非常棒。

## LazyVim 基础

如前所述，我不打算在这段简短的介绍里教你 vim，但我可以给你演示 LazyVim 的几个基础，以及怎么到处走动。

首先，Neovim 有个 leader 键的概念。它基本上是通往所有命令的入口。LazyVim 把它设成了 `Space`。所以你只要按一下它，等一秒，就会看到一堆选项带着说明列出来。

下面是一些我天天用的基础命令：

- `Space Space` —— 在当前目录里模糊查找任意文件。
- `Space S G` —— 用 grep 搜索所有文件，带预览。
- `Space E` —— 开关文件树。
- `Ctrl + W W` —— 在文件树和编辑器之间来回跳。
- `Shift + H` —— 在打开的标签页（vim 里叫 buffer）之间向左移动。
- `Shift + L` —— 向右移动。
- `Space B D` —— 关闭一个标签页。
- `Space B O` —— 关掉除当前之外的所有标签页。
- `Space G G` —— 在当前目录以浮动窗格启动 LazyGit。
- `Space U W` —— 开关软换行。

在文件树里时（`Space E` 唤出，`Ctrl + W W` 跳过去），按 `a` 新建文件，按 `A` 新建目录。在树里按 `?` 可以看到所有命令。

如果你想掌握 vim 的基本语法，我写过[三段式语法](https://world.hey.com/dhh/wonderful-vi-a1d034d3)，以及怎么打出那些帅气的连招！

所有可用命令见 [LazyVim Keymaps 页面](https://www.lazyvim.org/keymaps)。

## 启动 Neovim

你可以用 `Super + Shift + N` 启动 Neovim（这个绑定启动的是你的默认编辑器，出厂就是 Neovim），但通常更省事的做法是从终端驱动它：进到你要工作的目录，然后敲 `n`。`n` 是 `nvim` 的别名，默认会用当前目录打开。想打开单个文件就 `n myfile.txt`。

## 用 Neovim 编辑需要 sudo 的文件

如果你要编辑只有超级用户才能改的文件，可以运行 `sudoedit /etc/sudoers.d/00-sudo-only-file`，这样用的是配好全部插件的 neovim。
