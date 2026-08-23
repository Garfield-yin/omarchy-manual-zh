# 网络

Omarchy 的网络由 NetworkManager 负责，你通过[顶栏](05-the-top-bar.md)上的网络图标或 `Super + Ctrl + W` 来驱动它。

那个面板会扫描 Wi-Fi 网络、显示信号强度并完成连接。以太网什么都不用管 —— 插上就能用。如果你更想待在终端里，`nmtui` 提供同样的控制项，另外也有一个 `omarchy network` 命令组。

## 分享你的 Wi-Fi

与其把一长串密码念出来，不如在连着 Wi-Fi 时运行 _Setup > Network > QR Code_。屏幕上会出现一个二维码，任何手机摄像头扫一下就能加入。这属于那种「知道有这功能之后你会比预想中用得更频繁」的东西。

如果你确实需要密码本身，`omarchy network password <interface>` 会把它打印出来。

## DNS

Omarchy 用的是你的网络通过 DHCP 下发的 DNS。你可以在 _Setup > Network > DNS_ 下为整台机器覆盖它，Cloudflare 和 Google 都是一键可选。选 _Custom_ 则可以输入你自己的服务器。

在终端里，`omarchy dns` 打印当前提供商，`omarchy dns Cloudflare` 设置一个。

## 固定 Wi-Fi 频段

如果你的路由器把 2.4GHz、5GHz 和 6GHz 放在同一个网络名下，你的笔记本有时会死抱着慢的那个不放。`omarchy network band` 显示你在哪个频段上，`omarchy network band 5` 把它固定下来。用 `auto` 让它重新自动选择。

它固定的是频段而不是某个具体的接入点，所以你在 AP 之间的漫游照常进行。

## 到底有多快？

_Trigger > Speed Test > Network Speed Test_ 用一对表盘测量你实际的上下行速度。终端里是 `omarchy network speedtest down` 或 `up`。（如果你要给另一处瓶颈跑分，那个菜单里旁边还有一个磁盘测速。）

## 防火墙

防火墙默认开启，阻断所有入站流量，只有一个例外：53317 端口，好让 [LocalSend](22-guis.md) 开箱即用。

SSH 默认关闭，直到你通过 _Setup > Security > SSHD_ 打开它 —— 那会启动守护进程、开放 22 端口并做防暴力破解的限速，同时授权一个密钥。Docker 也被锁住了，容器不会不小心把自己暴露给全世界。完整说明见[安全](48-security.md)。

## Tailscale

[Tailscale](https://tailscale.com/) 是一个 mesh VPN，让你通过互联网访问自己所有的电脑和服务器变得既简单又安全。用 _Install > Service > Tailscale_ 安装。

装好后你会在顶栏得到一个 Tailscale 面板，用来连接和断开 tailnet、切换账号、挑选出口节点 —— 你自己的机器和 Mullvad 的各个区域都会出现在列表里。它还能浏览你的机器，而 Taildrop 就在那儿：选中一台机器按 `s` 给它发文件，或者按 `c`、`n`、`d` 分别复制它的 IP、名称或完整 DNS 名。终端里的等价命令是 `omarchy tailscale send <machine> [file...]`，别人发给你的文件会自动落在 `~/Downloads`。

安装它还会附带一个用于 Tailscale 管理控制台的 Web 应用。

## 出问题的时候

在重启之前，先试试单独重启出问题的那一块。_Update > Hardware_ 下有 Wi-Fi、蓝牙、音频和触控板，重新加载其中之一就能解决大多数「五分钟前还好好的」的情况。见[故障排查](45-troubleshooting.md)。
