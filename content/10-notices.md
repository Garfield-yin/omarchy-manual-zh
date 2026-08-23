# 速报

用速报快捷键可以快速查看日期时间、电池状态和当前天气。

### 日期与时间 {#date-time}

`Super + Ctrl + Alt + T`

 ![notice-datetime](images/notice-datetime.webp)

### 天气 {#weather}

`Super + Ctrl + Alt + W`

 ![notice-weather](images/notice-weather.webp)

位置是根据你的 IP 地址推断的，通常够准，但也不总是。你可以用 `omarchy weather location --set Malibu` 把它固定下来，或者加上坐标做到精确：`omarchy weather location --set Malibu 34.0259,-118.7798`。单独运行 `omarchy weather location` 可以看它认为你在哪儿，加 `--clear` 则退回自动检测。

### 电池 {#battery}

`Super + Ctrl + Alt + B`

 ![notice-battery](images/notice-battery.webp)
