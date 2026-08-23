# Mac 支持

Omarchy 内置了对 **Intel Mac** 的支持。目前有几个已知限制，但只要你了解并接受它们，就可以给你的老 Mac 装上 Omarchy，让它焕发新生。

请注意，目前不直接支持在 M 系列 Mac 上安装。关于这方面的进展，可以在我们 [Discord](https://discord.gg/tXFUdasqhY) 的 #omarchy-on-other 频道里了解更多。

在一次简单测试中，我们仅仅通过安装 Omarchy，就在一台 2019 款 MacBook Pro 上取得了 36% 的性能提升。

 ![macbook-omarchy](images/macbook-omarchy.webp)

### 在 Mac 上安装 Omarchy {#installing-omarchy-on-mac}

目前 Omarchy 只支持作为**唯一**安装的操作系统。安装过程中硬盘会被抹掉，macOS 将无法再启动。

如果之后想要，你仍然可以通过 Internet Recovery 恢复它。

在这一部分里，我们假设你已经读过[快速上手](02-getting-started.md)并且 U 盘已经准备好了。如果还没有，现在就去弄。

#### 关闭 Secure Boot {#disable-secure-boot}

要从可启动 U 盘引导、以及要引导这个系统，都必须关闭苹果的 Secure Boot。关闭方法如下：

1. 关掉你的 Mac
2. 开机并_立即_按住 Command-R，直到看到加载画面出现
3. 选择你的用户，如果提示则输入密码
4. 进入恢复界面后，从菜单栏选择 **Utilities > Startup Security Utility**
5. 在提示认证时输入密码
6. 在 Secure Boot 选项中选择 "No Security"
7. 在 External Boot 选项中选择 "Allow booting from external or removable media"

#### 开始安装 {#start-the-installation}

1. 插入 U 盘
2. 重启 Mac 并_立即_按住 Option，直到看到启动设备选择画面
3. 选择那个橙色的 EFI Boot 设备
4. 按[常规流程安装](02-getting-started.md)

安装程序会识别出 Mac 硬件并自动应用所需的修复：Broadcom Wi-Fi 驱动与固件、部分 MacBook 型号需要的 SPI 键盘驱动，以及这些型号的 NVMe 挂起修复。

### 已知限制 {#known-limitations}

社区成员一直在为这些挑战寻找解决方案，所以如果这些问题对你有影响，可以加入我们 [Discord](https://discord.gg/tXFUdasqhY) 的 #omarchy-on-other 频道，看看有没有最新的解决办法。

#### 搭载 T1 芯片的设备 {#devices-with-t1-chip}

Apple T1 芯片于 2016 年末推出，仅用于第一代带 Touch Bar 的 MacBook Pro。
- MacBook Pro 13 英寸（2016，两个 Thunderbolt 3 接口）—— 型号：A1706
- MacBook Pro 13 英寸（2016，四个 Thunderbolt 3 接口）—— 型号：A1708
- MacBook Pro 15 英寸（2016）—— 型号：A1707

#### 已知问题 {#known-issues}

- Touch Bar 不可用
- 声音不可用

#### 搭载 T2 芯片的设备 {#devices-with-t2-chip}

Apple T2 安全芯片于 2017 年推出。随着 2020 年起向 Apple 自研芯片（M 系列）过渡，T2 芯片被停用。

- iMac Pro（2017）—— 型号：A1862
- MacBook Pro 13 英寸（2018，四个 Thunderbolt 3 接口）—— 型号：A1989
- MacBook Pro 15 英寸（2018）—— 型号：A1990
- MacBook Air（Retina，13 英寸，2018）—— 型号：A1932
- Mac mini（2018）—— 型号：A1998
- MacBook Pro 13 英寸（2019，两个 Thunderbolt 3 接口）—— 型号：A2159
- MacBook Pro 13 英寸（2019，四个 Thunderbolt 3 接口）—— 型号：A2178
- MacBook Pro 15 英寸（2019）—— 型号：A1990
- MacBook Pro 13 英寸（2020，两个 Thunderbolt 3 接口）—— 型号：A2265
- MacBook Pro 15 英寸（2020）—— 型号：A1990

在这些型号上，安装程序会自动配置打过补丁的 `linux-t2` 内核、T2 音频配置、苹果的 Broadcom Wi-Fi/蓝牙固件，以及通过 `t2fanrd` 实现的风扇控制。Touch Bar 则依靠内核内置的 Boot Camp 式支持运行。
