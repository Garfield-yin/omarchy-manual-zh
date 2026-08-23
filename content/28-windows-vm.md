# Windows 虚拟机

Omarchy 提供了一种通过 Docker 虚拟机运行 Windows 的便捷方式。用 Omarchy Menu（`Super + Space`）的 _Install > Windows_ 安装。

你的机器需要 KVM 虚拟化支持，大多数机器都有 —— 但有时在 BIOS 里被关掉了，如果是那样，安装程序会告诉你。你还得留出磁盘空间：分给 Windows 的那部分，再加上镜像本身大约 10GB。

安装程序会问你分多少内存、多少 CPU 核心、多少磁盘（64GB 或以上是合理下限），然后问一个 Windows 用户名和密码。留空的话就是 `docker` / `admin`。下载要花一阵子 —— 10–15 分钟算正常 —— 你可以在浏览器里打开 `http://127.0.0.1:8006` 跟进度。

 ![windows-vm](images/windows-vm.webp)

## 使用

装好之后，从应用启动器启动 _Windows_。这会在虚拟机没运行时把它启动起来，并通过 RDP 全屏连上去。冷启动时给它 15–30 秒。

RDP 会话带声音、你的麦克风，以及共享剪贴板，所以在 Linux 和 Windows 之间复制文字就是能用。分辨率跟随你的窗口，Omarchy 还会把你的显示缩放传过去，所以在 HiDPI 屏幕上不会糊成一团。

关掉 RDP 窗口时，虚拟机会自动关机。如果你更希望让它继续跑 —— 比如里面有东西正在忙 —— 那就改用 `omarchy windows vm launch --keep-alive` 启动。

其余的控制都在同一条命令上：

```bash
omarchy windows vm status    # 是否在运行？
omarchy windows vm stop      # 关掉它
omarchy windows vm launch    # 启动并连接
```

## 共享文件

你家目录下的 `~/Windows` 目录会自动与虚拟机共享。想让 Windows 能访问的文件就放那儿。虚拟机访问不到你文件系统的任何其他部分，所以 Windows 那边就算有什么脏东西你也是安全的。它自己的虚拟磁盘放在 `~/.windows`。

虚拟机的端口只绑定在 localhost 上，所以你网络上的任何东西都够不到这台 Windows 机器。

## 限制与授权

这套方案没有 GPU 直通，所以不适合打游戏或剪视频。但要跑 Microsoft Office 或者其他你非用不可的东西，它是个很好的办法。

安装的版本是 Windows 11 Pro，未激活。要用那些受限功能，你得自备许可证密钥。

如果这台电脑出厂时带 Windows，那么即便装了 Omarchy，OEM 密钥仍然留在固件里。用 `omarchy windows key` 可以打印出来。那个密钥绑定在这台机器上 —— 它能激活重装在这套硬件上的 Windows，但通常激活不了虚拟机。

之后想改资源分配，编辑 `~/.config/windows/docker-compose.yml`，挂载 USB 设备也在这个文件里做。全部选项见 [Dockur Windows 项目](https://github.com/dockur/windows)。

想把整套东西清掉，用 Omarchy Menu 的 _Remove > Windows_。那会删掉虚拟机的磁盘和它的全部数据，所以先确认你在意的东西已经从 `~/Windows` 里取出来了。
