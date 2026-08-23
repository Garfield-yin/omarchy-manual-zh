# 统一剪贴板与历史

在 Linux 上，通常终端里复制粘贴要用 `Ctrl + Shift + C/V`，其他地方则要用 `Ctrl + C/V`。对任何不是在 Linux 里泡大的人来说，这都很难习惯！如果你是从 Mac 过来的，从 Super 换成 Ctrl 同样别扭。

Omarchy 用一套（几乎）到处都能用的统一剪贴板快捷键解决了这两个问题：

| 快捷键 | 命令 |
| ------- | ----------- |
| Super + C | 复制 |
| Super + X | 剪切 |
| Super + V | 粘贴 |
| Super + Ctrl + V | 剪贴板历史 |

_注意：大多数 agent 工具会用 `Ctrl + V` 粘贴图片，而用 `Super + V` 粘贴文字。_

### 剪贴板历史 {#clipboard-history}

剪贴板历史由 Omarchy shell 提供，文字和图片都支持。按 `Super + Ctrl + V` 唤出，用 Return 选中条目，它就会被放进剪贴板，随时可以用 `Super + V` 粘贴。

 ![clipboard-history](images/clipboard-history.webp)

你也可以直接开始打字来搜索历史：

 ![clipboard-history-search](images/clipboard-history-search.webp)
