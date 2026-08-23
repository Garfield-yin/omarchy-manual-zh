# Shell 工具

除了标准的 Linux 工具，Omarchy 还带了一批增强版的 shell 工具。下面是几个关键的。

## fzf

[fzf](https://junegunn.github.io/fzf/) 通过 `ff` 别名提供文件模糊查找。进到任意目录，敲 `ff`，你就能一路模糊查找到那棵树里的任何文件，同时在右侧看到正在收窄的那些文件的预览。

你可以用 `Ctrl + R` 让 fzf 在命令历史里做模糊查找。

你在 Neovim 里敲 `Space Space` 时用的也是这个工具。

完整手册见 `man fzf`。

## Zoxide

[Zoxide](https://github.com/ajeetdsouza/zoxide) 是 cd 的替代品。它记住你去过的目录，这样下次跳过去更容易。比如你 `cd ~/.config/omarchy` 过一次，下次只要 `cd omarchy`（甚至只打 `cd oma`），Zoxide 就会直接把你送过去。

完整手册见 `man zoxide`。

## ripgrep

[ripgrep](https://github.com/BurntSushi/ripgrep) 用 `rg <pattern> <path>` 搜索文件内容，比如 `rg Controller app/` 就能找出 app 目录下所有提到 `Controller` 的地方。

你在 Neovim 里敲 `Space S G` 时用的也是这个工具。

完整手册见 `man rg`。

## eza

[eza](https://eza.rocks/) 是 ls 的替代品。它给出的目录列表信息更多，还有颜色和图标。默认 eza 已经被别名为 ls。你还可以用 `lt` 得到两层嵌套的列表，`lsa` 得到包含隐藏文件的列表，`lta` 则是包含隐藏文件的嵌套列表。

完整手册见 `man eza`。

## fd

[fd](https://github.com/sharkdp/fd) 是更好用的 `find` 替代品。用 `fd person.rb` 在当前目录树里找一个叫 `person.rb` 的文件。`fd person.rb /` 会搜索整个文件系统。`fd person.rb / -H` 则搜索整个文件系统，包括隐藏目录。

完整手册见 `man fd`。

## bat

[bat](https://github.com/sharkdp/bat) 是带语法高亮、行号和分页的 `cat`。运行 `bat somefile.rb`，你就明白为什么很难回头了。它还在别处悄悄为你干活：给你的 man 页面上色的是它，`ff` 里渲染预览的也是它。

完整手册见 `man bat`。

## tldr

[tldr](https://tldr.sh/) 专治那种一上来就先讲三屏历史、迟迟不给一个例子的 man 页面。`tldr tar` 直接给你那几条你真正想要的调用方式。

## yt-dlp

[yt-dlp](https://github.com/yt-dlp/yt-dlp) 从 YouTube 和另外几百个网站下载视频。`yt-dlp <url>` 会把可用的最佳画质抓到当前目录。

完整手册见 `man yt-dlp`。

## try

[try](https://github.com/tobi/try) 让你用带日期戳的目录轻松管理编程实验。所有实验都放在 `~/Work/tries` 下，用 `try` 访问。
