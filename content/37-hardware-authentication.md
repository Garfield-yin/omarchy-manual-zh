# 硬件认证

### 指纹认证 {#fingerprint-authentication}

很多笔记本自带指纹传感器用于认证。在 Omarchy 里，你可以通过 Omarchy Menu（`Super + Space`）里的 _Setup > Security > Fingerprint_ 来启用它。

那会安装指纹相关的软件包、采集你的指纹并验证，之后你就可以用指纹从锁屏解锁（用 `Super + Ctrl + L` 触发锁屏）、进入 sudo 模式，以及授权系统提示了。

当笔记本盖子合上时，指纹提示会被自动跳过，你会直接进到密码提示，而不是干等一个你够不着的传感器。如果你在其他情况下需要用一把没有传感器的外接键盘工作，那么在 `sudo` 要你按指纹时按 `CTRL + C` 即可。

你可以在 Omarchy Menu 的 _Remove > Security > Fingerprint_ 下移除指纹认证。

### Fido2 认证 {#fido2-authentication}

如果你用的是 Fido2 设备，可以通过 Omarchy Menu（`Super + Space`）的 _Setup > Security > Fido2_ 把它配置为 `sudo` 认证方式。不过它覆盖的是 `sudo` 和系统授权提示，而不是解锁你的电脑。

你可以在 Omarchy Menu 的 _Remove > Security > Fido2_ 下移除 fido2 认证。
