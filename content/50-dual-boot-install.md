# 双系统安装

你可以把 Omarchy 装到单个分区里，与 Windows 或其他系统共存。

这种安装方式默认同样带 LUKS 分区加密，所以实际上和整盘安装没什么两样，只是需要磁盘上有可用的空闲空间。

## 在 Windows 上腾出空间

要与 Windows 共存安装，在开始菜单里输入 `disk management`，选择 **创建并格式化硬盘分区**。

 ![dual-boot-1](images/dual-boot-1.webp)

找到合适的分区，右键，选择 **压缩卷**。

![dual-boot-2](images/dual-boot-2.webp)

 输入你想压缩出来的容量。注意这就是你将来 Omarchy 安装的大小，其中包含引导分区。

 ![dual-boot-3](images/dual-boot-3.webp)

完成后你应该会看到类似这样的画面，本例中那块 50GB 的区域就是我们要装 Omarchy 的地方。

 ![dual-boot-4](images/dual-boot-4.webp)

## 安装 Omarchy

Omarchy 的安装流程基本和平常一样。选完硬盘之后，你会看到 **Free space install** 选项。选它，就不会抹掉整块硬盘。

 ![dual-boot-5](images/dual-boot-5.webp)

确认一切无误，然后像平常一样等安装完成。和整盘安装一样，你也可以在这一步选择不加密安装（不推荐）。
 ![dual-boot-6](images/dual-boot-6.webp)

## 把其他系统加进引导程序

装完 Omarchy 之后，你会发现现在默认的引导程序是 Limine。有了它，你也可以把 Windows 之类的其他系统加进 Limine 的选项里。

做法是运行 `limine-scan`，按提示把你想要的项目加进 limine 配置。之后开机时，你就会看到 Omarchy 的常规选项，以及 Windows Boot Manager 或其他系统。

## BitLocker

有一点很重要：这种安装方式与 BitLocker 不兼容，因为 BitLocker 加密的是整块硬盘而不只是某个分区。如果你遇到提示 BitLocker 已启用的错误，请启动到 Windows，进入 **设置 → 隐私和安全性 → 设备加密**，把 BitLocker 关掉。解密可能需要一些时间。

 ![dual-boot-7](images/dual-boot-7.webp)
