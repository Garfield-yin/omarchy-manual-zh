# 商业应用与服务

Omarchy 主要专注于提供自由、开源的软件，但它对此并不狂热。有时候最好的方案就是商业产品，那也完全没问题。下面是一些我们提供了便捷安装的选项。

## 1Password

把密码放在密码管理器里是最佳实践。如果你在团队里工作，就更是如此。[1Password](https://1password.com/) 是个很好的方案，它还带一个命令行工具，方便在脚本里集成密钥查询。

用 `Super + Shift + /` 启动 1Password。如果还没装，这个快捷键会先启动安装（你也可以用 Omarchy Menu 的 _Install > Service > 1Password_）。安装程序也会为 Chromium 装好 1Password 扩展。

## Bitwarden

[Bitwarden](https://bitwarden.com/) 是密码管理器领域的开源替代品，其免费档位足以覆盖大多数个人用途。用 Omarchy Menu 的 _Install > Service > Bitwarden_ 安装，同时会带上 Bitwarden 的命令行工具。

## Spotify

[Spotify](https://spotify.com/) 是全球最流行的流媒体音乐服务。它的 Linux 应用提供了你期待的一切，包括离线播放。

用 `Super + Shift + M` 启动 Spotify。和 1Password 一样，如果 Spotify 还没装，这个快捷键会先启动安装（或者用 Omarchy Menu 的 _Install > Service > Spotify_）。

## Dropbox

[Dropbox](https://www.dropbox.com/) 是在多台机器间同步文件、同时在云端留一份备份的好办法。要配置它，从 Omarchy Menu 选 _Install > Service > Dropbox_。跑起来之后，把鼠标移到顶栏右侧的托盘区，右键点 Dropbox 图标完成剩余设置。

## Tailscale

[Tailscale](https://tailscale.com/) 是一个 mesh VPN，让你通过互联网安全地访问自己所有的电脑和服务器变得极其简单。要配置它，从 Omarchy Menu 选 _Install > Service > Tailscale_。

它会在顶栏获得一个面板、一个用于管理控制台的 Web 应用，以及用于在你的机器之间传文件的 Taildrop —— 见[网络](35-networking.md)。

## ONCE

[ONCE](https://once.com/) 是 37signals 那条「买断一次、跑在你自己服务器上」的产品线，比如 Campfire 聊天系统。从 Omarchy Menu 选 _Install > Service > ONCE_ 安装，它会启用后台服务并把你送进 ONCE 的终端界面，接下来就交给你了。

## NordVPN

[NordVPN](https://nordvpn.com/) 是一个常规的 VPN 服务，让你的流量可以从全球大多数地区出口。要配置它，从 Omarchy Menu 选 _Install > Service > NordVPN_。按它的要求重启之后，运行 `nordvpn login` 完成认证。
