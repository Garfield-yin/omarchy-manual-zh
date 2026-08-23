# 浏览器

Omarchy 默认带的浏览器是 [Chromium](https://www.chromium.org/)。它就是纯粹的开源构建版本，配色与你系统的其余部分一致；`Super + Shift + Return` 打开的是它，每一个 [Web 应用](25-web-apps.md)也都跑在它里面。

如果 Chromium 不合你口味，你并没有被锁死。在 Omarchy Menu 的 _Install > Browser_ 下你能找到 Chrome、Edge、Brave、Brave Origin、Firefox 和 [Zen](https://zen-browser.app/)。选一个，Omarchy 就会替你安装它、配好它的策略目录，并把你当前的主题应用上去。

## 设为默认

装了一个浏览器并不会自动把它扶正。等它到了机器上之后，去 _Setup > Defaults > Browser_ 选它 —— 这个菜单只列出你确实装了的浏览器，并给当前默认的那个打上勾。

在终端里是：

```bash
omarchy default browser firefox
```

不带参数运行，它会告诉你当前的默认是谁。这条命令设置的是 XDG handler，所以跟着变的不只是 Omarchy 的快捷键 —— 任何打开链接的东西，从聊天应用到终端命令，都会去到你选的那个浏览器。

## Copy URL 与 Download Video

Chromium 家族的浏览器（Chromium 本身、Chrome、Edge 和 Brave）会带上两个 Omarchy 扩展，它们能从浏览器里伸手够到你系统的其余部分。

**Copy URL** 用 `Alt + Shift + L` 把当前标签页的地址放进剪贴板。这比点进地址栏再复制要快，而且因为它走的是系统剪贴板而不是浏览器的，你会收到一条 Omarchy 通知作为确认，URL 也立刻可以在[剪贴板历史](08-unified-clipboard-history.md)和其他所有应用里使用。如果你更喜欢点，工具栏上也有按钮。

**Download Video** 用 `Alt + Shift + D` 抓取你正在看的页面上播放的视频。它把 URL 交给 [yt-dlp](https://github.com/yt-dlp/yt-dlp)，所以适用范围远不止 YouTube，下载会落在 `~/Videos`。进度会显示在音量和亮度用的那个 OSD 里，原地更新而不是堆成一串通知。想让文件去别的地方就设置 `OMARCHY_YTDLP_DIR` —— 环境变量该放哪儿见 [FAQ](46-faq.md)。

这两个扩展都通过一个小小的原生消息宿主（native messaging host）与 Omarchy 通信，它会随浏览器一起装好。正是这块东西，让网页里的视频最终能落到你的家目录、让 URL 能进你的剪贴板管理器 —— 这是普通扩展自己做不到的。

这些只针对 Chromium 家族。Firefox 和 Zen 没有。

## Firefox 与 Zen

Firefox 和 Zen 属于另一个家族，所以待遇不同：Omarchy 会为它们装一个 policies 文件来设定合理的默认值，并把它们切到原生 Wayland 模式 —— 你会需要这个，因为它关系到分数缩放和顺滑的触控板滚动。

它们不会得到上面那些 Chromium 扩展，也不会被 Omarchy 配色，所以这部分体验得靠你自己张罗。

## 卸掉

你在这里装的任何东西都可以在 _Remove > Browser_ 下撤掉。Chromium 不在那个列表里 —— 它是基础系统的一部分。
