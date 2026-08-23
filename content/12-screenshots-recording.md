# 截图与录屏

所有从屏幕上抓东西的操作都挂在 Print Screen 键上。单按一下是截图，配上修饰键则分别是录屏、取色、或者提取某块区域里的文字。如果你的键盘根本没有 Print Screen 键，`Super + Ctrl + C` 会以菜单形式打开同一组功能。

| 快捷键 | 功能 |
| ------ | -------- |
| `Print Screen` | 截图 |
| `Alt + Print Screen` | 录屏（或者停止正在进行的录制） |
| `Super + Print Screen` | 取色器 |
| `Super + Ctrl + Print Screen` | 从区域中提取文字 |
| `Super + Ctrl + C` | 捕获菜单 |
| `Super + Ctrl + .` | 转码图片或视频 |

## 截图

按下 `Print Screen`，屏幕会冻结，这样你瞄准的时候画面不会在底下乱动。拖出一个框就是自由选区；或者只点一下，截图会自动吸附到你点中的那个矩形 —— 点在窗口上就是那个窗口，点在顶栏或空隙上就是整块显示器。改主意了？再按一次 `Print Screen` 关掉选择器。

结果会同时去两个地方：一个 PNG 存进你的图片目录，同时也进剪贴板，所以你可以用 `Super + V` 直接粘进聊天窗口。会弹出一条带缩略图的通知。点它（或者按 `Super + Alt + ,` 触发最近一条通知），截图就会在标注编辑器 Tensaku 里打开，你可以在发出去之前画上箭头和方框。

文件默认落在 `~/Pictures`，命名形如 `screenshot-2026-08-13_14-22-05.png`。如果你想单独放一个文件夹，设置 `OMARCHY_SCREENSHOT_DIR` —— 会话环境变量该放哪里见 [FAQ](46-faq.md)。目录不存在的话 Omarchy 会替你创建。编辑器也可以换，用 `OMARCHY_SCREENSHOT_EDITOR`。

在终端里，`omarchy screenshot` 做的是同一件事，而且你可以说得更明确：`omarchy capture screenshot region` 只做自由选区，`windows` 吸附到窗口和显示器矩形，`fullscreen` 则完全跳过选择器直接抓当前显示器。第二个参数给 `copy` 表示只放剪贴板，给 `save` 表示只存磁盘。

### 用键盘操作选择器 {#driving-the-picker-from-the-keyboard}

选区界面出现时，你完全可以不碰鼠标：

| 按键 | 功能 |
| --- | -------- |
| `Return` | 捕获高亮的窗口 |
| `Ctrl + Return` | 捕获整个屏幕 |
| `Tab` / `Ctrl + Tab` | 高亮下一个 / 上一个窗口 |
| 方向键 | 高亮该方向上的窗口 |

方向键和 Tab 会把鼠标指针移到它们选中的窗口上，所以高亮会跟着走，你能看清自己即将捕获什么。这些绑定只在选区界面存在时生效，所以不会和你自己配置里的任何东西打架。

## 录屏

`Alt + Print Screen` 直接打开 _Trigger > Capture > Screenrecord_，它会问你声轨要什么：不要音频、桌面音频、桌面加麦克风，或者桌面加麦克风加摄像头。最后那个只有在你真的插了摄像头时才会出现。选完之后会出现和截图一样的选择器：拖一块区域，或者点一个窗口/显示器。

录制由 gpu-screen-recorder 完成，它在 GPU 上以 60fps 编码，必要时回落到 CPU。结果是一个 MP4，放在 `~/Videos`，命名形如 `screenrecording-2026-08-13_14-22-05.mp4`。设置 `OMARCHY_SCREENRECORD_DIR` 可以改路径 —— 但注意，和截图目录不同，这个目录必须已经存在，否则录制会拒绝启动。

录制过程中，顶栏上会出现一个小指示器。点它就停。你也可以再按一次 `Alt + Print Screen`，或者用 _Trigger > Capture > Screenrecord_ 下的 _Stop Screenrecording_ 项 —— 那一项只在确实有东西正在录制时才出现。

停止时它会先做点收尾再把文件交给你：裁掉第一帧；如果有音频，会归一化到 -14 LUFS，并把开头 PipeWire 采集的那一下爆音静掉。然后弹出一条带录制缩略图的通知。点它就用 mpv 播放这个文件。

### 摄像头浮层 {#the-webcam-overlay}

带摄像头录制时，摄像头会以一个钉住的、裁成竖版的小窗口出现在你所录内容的右下角。如果它挡住了你需要的东西，可以现场调整大小：

| 快捷键 | 功能 |
| ------ | -------- |
| `Super + Alt + [` | 缩小摄像头浮层 |
| `Super + Alt + ]` | 放大摄像头浮层 |

一共三档 —— 小、中、大 —— 快捷键在它们之间切换。默认是中。它们是按录制画面等比例的，所以无论你录的是 1080p 显示器还是 6K 显示器，摄像头占画面的比例都一样。而且如果你录的是一块区域而不是整块屏幕，浮层会锚定在那块区域的角上而不是显示器的角上，这样它就始终待在画面里。

你也可以直接调用 `omarchy-capture-webcam-resize small`，或者用 `reset` 回到中档。

## 文字、二维码与颜色

`Super + Ctrl + Print Screen` 框选一块区域并 OCR 进剪贴板。这在[文字提取与听写](11-text-extraction-dictation.md)里有完整说明。

_Trigger > Capture > QR Code_ 对二维码做同样的事。框选含二维码的区域，解码结果就进剪贴板。它只找二维码 —— 否则密集的屏幕内容很容易被误判成条形码。有一点值得知道：解码结果只进剪贴板，别处都不去。它不会被打印出来，不会出现在通知里，而且被标记为敏感内容，所以不会留在[剪贴板历史](08-unified-clipboard-history.md)里。二维码经常携带机密 —— 比如二次验证设置码背后的 `otpauth://` URI —— 你不会想让那种东西进日志。但粘贴照样好用。

`Super + Print Screen`（或 _Trigger > Capture > Color_）把光标变成吸管。点屏幕上任何地方，颜色值就进剪贴板。再按一次快捷键则不取色直接退出。

## 分享前先转码

一段 4K 录屏，或者手机里原样导出的 HEIC，往往大得没法直接发出去。`Super + Ctrl + .`（或 _Trigger > Transcode_）解决这个问题。它会给你一个针对 `~/Pictures` 和 `~/Videos` 的模糊文件选择器，然后询问格式和尺寸。

图片可转成 jpg 或 png，分高、中、低三档，宽度分别上限为 3160、2160 和 1080 像素。视频可转成 mp4 或动图 gif，分 4k、1080p、720p。转换后的文件写在原文件旁边，文件名里带上分辨率 —— 比如 `demo-1080p.mp4` —— 同时路径会以 file URI 形式复制到剪贴板，所以你可以直接粘进支持文件拖放的应用里。

如果你已经知道自己要什么，在终端里也能干：`omarchy transcode ~/Videos/demo.mov mp4 1080p`。另外还有 `omarchy transcode ascii`，把图片转成 ASCII 艺术 —— 那个主要是给[品牌定制](41-branding.md)用的。

## 发到别处

拿到文件之后，`Super + Ctrl + S` 打开分享菜单，通过 LocalSend 发给你网络上的另一台设备。见 [GUI 应用](22-guis.md)。
