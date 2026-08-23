# 导航

Omarchy 里的一切都通过键盘完成 —— _一切！_ 系统刚启动时，你光靠鼠标简直什么都干不了。但你可以按 `Super + Space` 唤出 Omarchy Menu，从这里几乎能做任何事。

不过 Omarchy Menu 甚至都不打算成为你日常操作系统的主要方式。我们还能更快！所有最重要的应用都直接绑定了各自的快捷键。终端是 `Super + Return`，浏览器是 `Super + Shift + Return`。先后按一下这两个，你就能看到 Hyprland 平铺的魔法：

 ![navigation-browser-terminal](images/navigation-browser-terminal.webp)

接着按 `Super + J`，可以把它们从左右并排改成上下堆叠：

 ![navigation-stacked](images/navigation-stacked.webp)

再按一次 `Super + J` 就变回并排。然后在浏览器上试试 `Super + Shift + Arrow Right`，两个窗口会交换位置。

现在试试 `Super + Ctrl + T` 启动活动监视器。它会以浮动窗口出现。你可以用 `Super + T` 把它并入平铺（再按一次又变回浮动）。接着按 `Super + Shift + F` 打开文件管理器，你就得到了一个漂亮的四宫格：

 ![navigation-fourway-tiling](images/navigation-fourway-tiling.webp)

用 `Super + Arrow` 在窗口之间移动焦点。焦点切过去的同时，鼠标指针也会移到新应用的中心。

按 `Super + Shift + 2`，当前聚焦的应用会被移到第二个工作区。`Super + Shift + 1` 把它移回来。（而 `Super + Shift + Alt + 2` 会把当前应用移到第二个工作区，但不跟着切过去。）

按住 `Super` 再用鼠标左键点住窗口，可以重新安排它的位置。按住 `Super` 用鼠标右键，则可以自由调整窗口大小。

关闭窗口用 `Super + W` 或 `Super + Q`（关闭全部窗口用 `Ctrl + Alt + Delete`）。

你还可以用 `Super + F` 进入全屏，或者用 `Super + Alt + F` 只占满宽度（保留顶栏），又或者用 `Super + Ctrl + F` 在窗口内部全屏（看 YouTube 时很好用！）。

### dwindle 与 scrolling 布局 {#dwindle-vs-scrolling-layout}

Omarchy 的默认布局叫 dwindle。它会让你在同一个工作区里打开的所有窗口始终可见，哪怕得把它们压得很小。

 ![navigation-dwindle-layout](images/navigation-dwindle-layout.webp)

但你也可以把某个工作区切换成 scrolling 布局：窗口横向排成一列，一直延伸到屏幕可见边缘之外。用 `Super + L` 把单个工作区切成这种布局。

 ![navigation-scrolling-layout](images/navigation-scrolling-layout.webp)

这个选择是按工作区记住的，而且会保留。所以你可以让工作区 1 用 dwindle 浏览网页，工作区 2 用 scrolling 写代码，重启之后它们还是这样。（同样的开关在 Omarchy Menu 的 _Trigger > Toggle > Workspace Layout_ 下。）

如果你想把 scrolling 设为默认布局，可以在 `~/.config/hypr/looknfeel.lua` 里设置：

```lua
hl.config({
  general = {
    layout = "scrolling",
  },
})
```

### 窗口分组 {#grouping-windows}

窗口可以用 `Super + G` 编成一组。进入分组后，只要该组处于活动状态，你启动的每个窗口都会归入这一组。在组内窗口之间移动用 `Super + Ctrl + Arrow Left/Right`，或者用 `Super + Alt + 1/2/3/4` 按顺序直接跳到某个组内窗口。

用 `Super + Alt + G` 可以把一个窗口移出分组，再按一次 `Super + G` 则拆散整个组。最后，用 `Super + Alt + 方向键` 可以把组外的窗口移进组里。

### 弹出窗口 {#popping-windows}

用 `Super + O` 可以把一个窗口从它所属的工作区里「弹」出来。它会被钉成一个浮动窗口，你切到哪个工作区它就跟到哪儿。对视频播放器之类的东西非常合适。

 ![navigation-popped-window](images/navigation-popped-window.webp)

### 便签工作区 {#scratchpad-workspace}

最后，还有一个特殊的便签（scratchpad）工作区，它会盖在你当前所在的工作区之上下拉出来，很像 Quake 的控制台。用 `Super + Grave` 或 `Super + S` 切换它，用 `Super + Shift + Grave` 或 `Super + Alt + S` 把窗口放进去。

它特别适合放一个跑着 agent 的终端，或者那些你想快速操作、又不想离开当前工作区的东西。想把窗口移出便签区，直接用 `Super + Shift + 1` 之类的把它送到别的工作区就行。

### 需要一点时间适应！ {#it-takes-some-getting-used-to}

用这种方式操作桌面，确实要花点时间才习惯。但一旦习惯了，你就很难再回到传统的鼠标驱动桌面体验了！
