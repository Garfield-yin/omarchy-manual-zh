# 品牌定制

Omarchy 允许你把公司 logo 或个人图片用在开机解锁界面、屏保和「关于」画面上。

### 开机解锁 {#boot-unlock}

用 `omarchy plymouth preview` 可以先看看你的自定义 logo 和配色会是什么样。它接受一个背景色、一个文字色、一个 logo png，以及预览图的输出路径：

```
omarchy plymouth preview '#1d2021' '#ebdbb2' logo.png preview.png
```

然后用 `omarchy plymouth set '#1d2021' '#ebdbb2' logo.png` 应用这套设置，它同时也会把 SDDM 登录界面改成同样的配色和 logo。想还原的话用 `omarchy plymouth reset`。

 ![branding-plymouth-shopify](images/branding-plymouth-shopify.webp)

### 屏保 {#screensaver}

你可以在 _Style > Screensaver_ 下更换屏保用的 logo。它是一个 ASCII logo，所以你可以直接编辑文本；但你也可以直接丢一张 png 或 svg 图片给它，我们会替你转成 ASCII。效果相当酷。

 ![branding-screensaver](images/branding-screensaver.webp)

那个菜单里有三项：

- **Edit Text** 用你的编辑器打开 `~/.config/omarchy/branding/screensaver.txt`。想打什么打什么、想贴什么贴什么 —— ASCII 艺术、你的名字、一句脏话。保存退出，屏保会立刻启动好让你看看效果。
- **Set From Image** 打开一个 png/svg 文件选择器，把它转成 ASCII 并把结果给你看。轮廓清晰的 logo 效果远好于照片。
- **Restore Default** 把 Omarchy 的 logo 放回来。

### 关于画面 {#about-screen}

同样这三个选项也出现在 _Style > About_ 下，用于你从 Omarchy Menu 打开的那个 _About_ 画面，用法完全一样 —— 文件是 `~/.config/omarchy/branding/about.txt`，而且每次改动后 About 窗口都会弹出来。About 的字符画会被转成比屏保更小的尺寸，因为它得装进一个窗口而不是铺满你的屏幕。

窗口开着的时候，每隔几秒会有一道绿色的微光斜掠过字符画，然后又归于静止。只要你的字符画里每个字符都只占一列宽，它也会有这个效果 —— 凡是 _Set From Image_ 生成的都符合。用 emoji 或双宽字符拼出来的字符画则保持静止；如果你自己保留了一份 fastfetch 配置，屏幕也一样静止。这几种情况下的静止 logo 是动画主动让路，而不是出了故障 —— 因为让微光滑过它们会把那一行的其余部分挤到错误的位置上。

 ![branding-about](images/branding-about.webp)

### 自己转换图片 {#converting-images-yourself}

那两个 _Set From Image_ 选项其实都只是在调用 `omarchy transcode ascii`。如果你想掌控转换过程，可以直接运行它：

```
omarchy transcode ascii ~/logo.svg ~/.config/omarchy/branding/screensaver.txt --width 100
```

它接受以终端列数和行数为单位的 `--width` 和 `--height`，一个 `--mode`（`braille` 是默认值，也精细得多；另一个是 `block`），一个用来判定哪些像素算作 logo 一部分的 `--threshold` 百分比，以及在你的 logo 是深底浅字时使用的 `--invert`。如果转出来是一团糊，通常该拧的旋钮就是 threshold。
