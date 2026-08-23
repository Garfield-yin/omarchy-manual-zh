# 文字提取与听写

### 文字提取 {#text-extraction}

按 `Super + Ctrl + PrtScr` 在屏幕上框选一块区域来提取文字。开源 OCR 模型 tesseract 会迅速把选区转成文本并放进剪贴板。然后按 `Super + V` 粘贴就行。

这在从图片页脚里抠地址、或者从网页大标题里抠电话号码时非常好用。

 ![text-extraction](images/text-extraction.webp)

### 听写 {#dictation}

Omarchy 通过 [Voxtype](https://voxtype.io/) 提供 AI 听写。用 Omarchy Menu 的 _Install > AI > Dictation_ 安装。默认会加载一个 150MB 的英语基础模型。但你可以在终端运行 `voxtype setup model` 来调整用哪个模型，也可以通过 `~/.config/voxtype/config.toml` 调整全部设置。

装好之后，按住 `F9`、或者用 `Super + Ctrl + X` 切换开关来听写，识别出的文字会出现在当前聚焦的输入框里。
