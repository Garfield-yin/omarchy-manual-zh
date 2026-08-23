# 安全

Omarchy 对安全极其认真。它的定位是一个你可以用来在_真实世界_里做_真正工作_的操作系统 —— 在那里，丢一台笔记本不能演变成一场安全事故。所以我们做了这些：

1. *全盘加密是强制的*：这是保护你数据物理安全最重要的一步。万一电脑丢失或被盗，数据会以标准 LUKS（Linux Unified Key Setup）完整加密。
2. *防火墙默认开启*：所有入站流量默认被阻断，只有 [LocalSend](https://localsend.org/) 的 53317 端口例外。连 ssh 都是关着的，直到你通过 _Setup > Security > SSHD_ 打开它 —— 该设置会作为流程的一部分开放 22 端口（并做防暴力破解的限速）。我们甚至用 [ufw-docker](https://github.com/chaifeng/ufw-docker) 方案锁住了 Docker 的访问，防止你的容器不小心暴露给全世界。
3. *Arch 永远拥有最新更新*：Omarchy 所基于的底层发行版 Arch 是滚动更新的。这意味着任何软件包中被发现并修补的安全漏洞，都能很快通过 `omarchy-update` 装上。这样你跑的永远是一切东西最新、最安全的版本。
4. *Omarchy 维护自己的软件包和镜像*：Omarchy 默认只依赖 Arch 自己的 core/extra/multilib 仓库以及它自己的 Omarchy 软件包仓库。你可以直接从 AUR 安装软件，但基础安装不会 —— 只有少数几个可选安装项（比如第三方浏览器）会从 AUR 拉取。
5. *Cloudflare 为我们抵御 DDoS*：Omarchy 的全部分发基础设施 —— ISO、Omarchy 软件包、Arch 镜像 —— 都受 Cloudflare 强大的 DDoS 防护保护，并托管在其 CDN 上。这带来了极佳的可用性。

## 修改你的密码

在加密安装上你有两个密码：开机解锁硬盘用的那个，以及登录和 `sudo` 用的那个。两者都可以在 Omarchy Menu 的 _Update > Password_ 下修改 —— 前者是 _Drive Encryption_，后者是 _User_。修改硬盘密码时会先要求输入当前密码，所以请准备好。

## 转手一台你已经在用的机器

如果你要把机器交给别人，不必重装。运行 Omarchy Menu 里的 _Setup > Reset Computer_，输入 `reset` 确认，然后重启。那会抹掉每一个用户账号和 `/home` 里的一切、丢弃你自安装以来所做的所有软件包和系统改动，并清除这台机器的身份 —— 网络连接、主机密钥，统统在内。重新起来的会是首次开机时的那个设置向导，等着新主人输入自己的名字、密码和加密密码。

它的原理是恢复安装程序拍下的基线快照，所以只在用 Omarchy ISO 安装的机器上可用。而在未加密的硬盘上，重置只是删除而非安全擦除，所以如果数据是敏感的，那就还是重装一遍吧。

## 免密码 sudo

有时候你希望 `sudo` 别再问了，最常见的是当一个 AI agent 正在替你做一大段系统层面的工作时。_Setup > Security > Passwordless Sudo_ 会把它关掉 15 分钟，然后自动装回去。计时结束前再运行一次可以提前结束；如果 15 分钟不够，用 `omarchy-sudo-passwordless 30` 传入你自己的分钟数。

对这一条要有清醒认识：只要它开着，任何以你的用户身份运行的东西都能不经询问地以 root 身份做任何事。这既是它的全部意义，也是它的全部风险。

## 签名密钥

所有 ISO 签名和 Omarchy 仓库软件包的公钥是 `40DFB630FF42BCFFB047046CF0134EE680CAC571`（[在 openpgp.org 上验证](https://keys.openpgp.org/search?q=pkgs%40omarchy.org)）。`omarchy/omarchy-keyring` 包里也包含它，并会用于无缝推送任何可能的更新。

任何 ISO 发行版的签名都可以通过在 URL 后加 .sig 得到，比如 https://iso.omarchy.org/omarchy-x.x.x.iso.sig。
