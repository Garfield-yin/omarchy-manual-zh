# 无人值守安装

Omarchy ISO 可以在没人守着键盘的情况下自行完成安装。如果安装程序发现第二块卷标为 `cidata` 的驱动器上带着它的配置文件，它就会把文件复制走、完全跳过设置向导，并自行重启进入装好的系统。不需要特制的 ISO，也不需要额外的引导菜单项 —— 没挂这样的驱动器时，一切照旧，你得到的还是常规向导。

这让 Omarchy 非常适合作为一次性开发环境的基础镜像：在 Proxmox 里或者用 Packer 建一台虚拟机，启动它，走开，然后 SSH 进去。`cidata` 是 cloud-init 的 `NoCloud` 卷标，所以常见的虚拟化工具都已经知道该怎么挂这样一块驱动器。

## 配置文件

这些文件正是安装程序自己的向导所写出来的东西，所以拿到一套起始文件最省事的办法，就是做一次交互式安装（比如在虚拟机里），然后把它写进 `/root` 的东西复制出来：

| 文件 | 必需 | 用途 |
|------|----------|---------|
| `user_configuration.json` | 是 | 硬盘、主机名、时区、键盘 |
| `user_credentials.json` | 是 | 用户名与密码哈希 |
| `user_full_name.txt` | 否 | Git 全名 |
| `user_email_address.txt` | 否 | Git 邮箱 |
| `user_encrypt_installation.txt` | 否 | 当配置里带 `disk_encryption` 块时为 `true` |
| `authorized_keys` | 否 | SSH 公钥，每行一个 |
| `tailscale_authkey` | 否 | 首次开机加入你的 tailnet 所用的 Tailscale 认证密钥 |

用 `openssl passwd -6 "yourpassword"` 生成 `user_credentials.json` 所需的密码哈希。

你也可以放一个名为 `defer-provisioning` 的空文件来代替 `user_credentials.json`。那会执行与你可以交互触发的[「为另一位使用者准备机器」安装](02-getting-started.md)相同的流程：机器在不含任何个人信息的情况下完成安装，谁第一个开机谁就选自己的键盘布局并创建自己的用户。这是为批量装机准备的模式 —— 那种场景下硬盘根本不该携带任何人的凭据。

## SSH 访问

当存在 `authorized_keys` 时，安装会把这些密钥设置为该用户的 `~/.ssh/authorized_keys`、启用 `sshd`，并为它打开防火墙。（标准的 Omarchy 安装虽然带 openssh，但服务是禁用的、端口是关闭的，否则一台无人值守的机器就没法连上了。）安装只会添加你的密钥 —— 它不会放松 SSH 守护进程的任何其他认证设置。

当存在 `tailscale_authkey` 时，机器会改为在首次开机时加入你的 tailnet：Tailscale 从 ISO 内置的软件包安装，防火墙放行 tailnet 接口，而一个后台任务会在机器真正联网之后立刻执行加入操作，失败则重试直到成功。请使用可重复使用的、预授权的密钥，这样一份驱动器镜像就能服务多台机器。

## 制作 cidata 驱动器

任何带正确卷标的文件系统都可以。做一个微型 ISO 是最省事的办法：

```bash
mkdir cidata
cp user_configuration.json user_credentials.json authorized_keys cidata/
genisoimage -output cidata.iso -volid cidata -joliet -rock cidata/
```

然后把它和 Omarchy ISO 一起挂到虚拟机上。下面是一个完整的 Proxmox 例子：

```bash
qm create 101 --name my-omarchy \
  --bios ovmf --machine q35 --cpu host --cores 4 --memory 8192 \
  --ostype l26 --scsihw virtio-scsi-single \
  --efidisk0 local-lvm:0,efitype=4m,pre-enrolled-keys=0 \
  --scsi0 local-lvm:40,discard=on,iothread=1 \
  --net0 virtio,bridge=vmbr0 --vga virtio --serial0 socket \
  --ide2 local:iso/omarchy.iso,media=cdrom \
  --ide3 local:iso/cidata.iso,media=cdrom \
  --boot order='scsi0;ide2'

qm start 101
```

启动顺序把硬盘排在前面是有意为之：首次启动时空硬盘会落空、转而从 ISO 引导，而装好之后系统就一直从硬盘启动了。

## 两点注意

加密的无人值守安装并非完全无人值守 —— 首次开机时仍然得有人输入 LUKS 口令。而且 `user_configuration.json` 里的 `disk_encryption` 块是以明文携带那个口令的，所以请把由加密安装生成的 cidata 驱动器当作它本来的样子看待：一份机密。
