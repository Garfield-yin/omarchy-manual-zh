# 快速上手

Omarchy 通过 ISO 镜像安装。你可以选择整盘安装（接管整块硬盘），也可以选择空闲空间安装（把 Omarchy 装进硬盘上未分配的空间）—— 后者就是与 Windows 或其他系统[双系统安装](50-dual-boot-install.md)的方式（注意：需要先在 Windows 里关掉 BitLocker）。无论哪种方式，安装默认都会启用全盘加密；而整盘安装会抹掉所选硬盘，所以如果用的是已有硬盘，务必先做好备份！

先[下载 Omarchy ISO](https://omarchy.org/)，写入 U 盘（Mac/Windows 上用 [balenaEtcher](https://etcher.balena.io/)，Linux 上用 [caligula](https://github.com/ifd3f/caligula)），然后从 U 盘启动。

_你必须在 BIOS 里关闭 Secure Boot 和/或 TPM。不关掉就装不了 Omarchy。这些是微软为 Windows 和微软关联的 Linux 发行版设计的安全机制。_

接着回答配置问题，并像这样确认：

 ![install-config](images/install-config.webp)

然后选择安装用的硬盘，剩下的就是靠在椅背上看安装表演了。最快的现代机器一分钟之内就能装完，就算是老电脑也不该超过 5 分钟。

 ![install-done](images/install-done.webp)

好了，可以开始 Omarchy 了！

### 请用有线或 2.4GHz 键盘！

全盘加密在开机时不接受蓝牙键盘输入密码，就像你没法用蓝牙键盘进 PC 的 BIOS 一样。你需要一把用 2.4GHz 接收器或者直接走线的键盘（顺带一提，走线的延迟本来就舒服得多！）。我个人非常喜欢 [Lofree Flow84](https://www.lofree.co/products/lofree-flow-the-smoothest-mechanical-keyboard)！

### 替别人安装

如果你是在给别人配电脑 —— 家人、新同事、买家 —— 那些个人问题不该由你代答。在安装程序的第一屏（键盘布局选择）按 `Ctrl + C`，Omarchy 会转而提供「为另一位使用者准备机器」的选项。系统会立即安装，但所有个人设置 —— 键盘布局、用户名、密码 —— 都推迟到机器第一次开机时再做。硬盘依然默认加密，新用户在首次开机时设定的密码同时也会成为加密密码。（一台你已经在用的机器也可以不重装就转手 —— 见[重置电脑](48-security.md)。）

### 无人值守安装

只要把配置放在第二块硬盘上交给它，ISO 也能完全自主完成安装 —— 不用键盘，不用向导。想把 Omarchy 当作虚拟机或批量机器的基础镜像，就该走这条路。见[无人值守安装](51-unattended-installs.md)。

### 不加密安装

Omarchy 默认带加密安装。对任何有可能丢失或被盗的电脑来说，这都是稳妥而负责的选择。你肯定不希望任何拿到你硬件的人都能读走你的数据！

但在某些特殊场景下 —— 比如在受保护的机房里远程安装 Omarchy，或者装一台不放敏感数据的临时机器 —— 你可能想跳过加密。在磁盘格式化确认那一步按 `Ctrl + C`，就能切换到不加密的安装方式。

### 卡住了找谁

如果卡住了，通常在[社区 Discord](https://omarchy.org/discord) 的 _#omarchy-help_ 频道里能找到愿意帮忙的人。
