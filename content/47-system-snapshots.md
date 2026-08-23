# 系统快照

我们会在每次 Omarchy 更新时自动创建快照；如果你想自己建一个，可以用 `omarchy-snapshot create`。

要引导并恢复某个快照，在 Limine 引导程序里选中它。（如果你现在是直接进到 Omarchy 解密界面的，那就得先在 BIOS 里把 Limine 选为启动项。）

在那个界面上，根据日期和版本选择你想进入的快照。快照对应的 Omarchy 版本显示在左下角。

 ![snapshots-bootloader](images/snapshots-bootloader.webp)

进去之后会弹出一条通知，告诉你当前处在一个可引导的快照里；点击它就会开始恢复流程。或者你也可以使用 `omarchy-snapshot restore`。

 ![snapshots-restore](images/snapshots-restore.webp)

这会恢复你的根文件系统，但不会恢复 `/home`。所以它适合用来撤销一次搞坏系统的更新，但不能用来找回丢失的个人文件。

这也意味着你的 `~/.config` 目录会原样保留。所以如果你回滚到某个库或应用的早期版本、而它把配置文件存成了新格式，那就得你自己手动处理了。

_注意：此功能仅在使用 Limine 引导程序的安装上可用，而 Limine 自 Omarchy 2.0 起就是默认引导程序。如果你用的是 GRUB 或 systemd-boot，则无法使用。_

### 跳过引导菜单 {#skipping-the-boot-menu}

如果你从不碰引导菜单，只想让机器直接进解密界面，运行 Omarchy Menu 里的 _Setup > Direct Boot_。那会添加一条直接指向 Omarchy 的 EFI 条目，于是固件会直接引导它，不在 Limine 停留。

代价就是开头提到的那点：开启直接引导之后，想进快照就得先从 BIOS 的启动菜单里选 Limine。再运行一次 _Setup > Direct Boot_ 可以移除该条目、回到经由 Limine 引导。有些固件对自定义 EFI 条目不太友好，所以这个设置在 American Megatrends 和苹果的固件上会拒绝执行。
