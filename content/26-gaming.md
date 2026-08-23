# 游戏

Omarchy 不只是为了_「生 产 力」_，也是为了找乐子 —— 还有什么比打游戏更有乐子？Omarchy 带了一整套游戏方案 —— Steam 和 RetroArch 负责原生与复古游戏，Battle.net、Lutris 和 Heroic 负责非 Steam 的商店，Moonlight 负责从 PC 串流，Xbox Cloud Gaming 和 NVIDIA GeForce NOW 负责云游戏，外加常青的 Minecraft。

多亏了 Valve 在 [proton 兼容层](https://en.wikipedia.org/wiki/Proton_(software))上的出色工作，如今 Linux 上已经有数以万计的现代游戏可玩。哦对了，你知道 [Steam Deck](https://store.steampowered.com/steamdeck/) 跑的其实就是 Arch 吗！

所有游戏安装项都在 Omarchy Menu（`Super + Space`）的 _Install > Gaming_ 下。想撤掉某一项，用 _Remove > Gaming_。

## Steam

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > Steam_ 安装 [Steam](https://store.steampowered.com/)。

装好之后，你就能用 `Super + Space` 启动 Steam。

注意 Steam 启动可能要 10–20 秒，而且它不会给任何「正在加载」的视觉反馈。

 ![gaming-steam](images/gaming-steam.webp)

## RetroArch

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > RetroArch_ 安装 [RetroArch](https://www.retroarch.com/)。它带了完整的 libretro 核心集，所以经典主机全都覆盖到了。

RetroArch 已经预配置好了漂亮的 CRT Royale 着色器，复古味道拿捏得刚刚好。

上手步骤：

1. 把你的 BIOS 文件放进 `~/Games/bios`，ROM 放进 `~/Games/roms`。
2. 按 `Super + Space` 打开启动器，输入 `retro` 启动 RetroArch。
3. 扫描 `~/Games/roms` 目录，然后就可以开玩了。

你也可以用 _Install > Gaming > RetroArch Game Launcher_ 给某个心爱的游戏在应用启动器里单独建一个入口，选好核心和 ROM 之后，就能从 `Super + Space` 直接进游戏。

 ![gaming-retroarch](images/gaming-retroarch.webp)

## Xbox Cloud Gaming

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > Xbox Cloud Gaming_ 安装 Xbox 云游戏 Web 应用。它「只是」该服务的一个 Web 应用，但启动快，1080p 下跑得很好。

如果你已经有 Xbox Game Pass，这是玩 Fortnite 以及其他没法在 Linux 上原生运行的作品的靠谱办法。

 ![gaming-xbox-cloud](images/gaming-xbox-cloud.webp)

## NVIDIA GeForce Now

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > NVIDIA GeForce NOW_ 安装云游戏服务 [NVIDIA GeForce NOW](https://www.nvidia.com/en-us/geforce-now/)。这是另一个玩那些 Linux 上没有原生版本的作品的好办法。

 ![gaming-geforce-now](images/gaming-geforce-now.webp)

## Minecraft

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > Minecraft_ 安装 Minecraft。

和 Steam 一样，请注意登录或启动之后可能要等一阵子下一屏才出来，而且等待期间不会有任何反馈。

 ![gaming-minecraft](images/gaming-minecraft.webp)

## Xbox 手柄

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > Xbox Controllers_ 安装蓝牙 Xbox 手柄支持。通过蓝牙（`Super + Ctrl + B`）配对手柄，它们就能在你所有游戏里工作了。如果你只是用 USB-C 线直连手柄，那就不需要装这个。

## Moonlight（从 PC 串流游戏）

[Moonlight 客户端](https://github.com/moonlight-stream/moonlight-qt)是 Omarchy 预装的，所以你可以立刻从一台跑着 [Sunshine](https://app.lizardbyte.dev/Sunshine/) 的 Windows PC 串流游戏。用 `Super + Space` 启动 Moonlight。

如果你的 Omarchy 机器和远端游戏 PC 都是有线连接，那体验和本地玩没有分别。把分辨率拉到原生、刷新率设成 120Hz、码率拉满 —— 这是在 Linux 上玩 Fortnite 这类竞技射击游戏的最佳方式。

你也可以运行 `omarchy install service sunshine` 把一台 Omarchy 机器变成宿主机，它会安装 Sunshine 并为你的局域网和 Tailscale 打开 Moonlight 的串流端口。

## Battle.net

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > Battle.net_ 安装 [Battle.net](https://eu.shop.battle.net/en-us)。这会以独立安装的形式、在 GE-Proton 下给你 Diablo、Starcraft 和 World of Warcraft 这类作品 —— 不需要 Steam、Lutris 或 Heroic。

 ![gaming-starcraft](images/gaming-starcraft.webp)

## Lutris（Windows 游戏）

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > Lutris_ 安装 [Lutris](https://lutris.net/)。要玩 EA、Ubisoft Connect 这类上面没有自带安装项的商店里的 Windows 游戏，Lutris 就是那条路。

安装过程有点粗糙，有时看着像什么都没发生 —— 耐心点，它在后台干活呢。

## Heroic 启动器（Epic Games）

从 Omarchy Menu（`Super + Space`）选 _Install > Gaming > Heroic (Epic Games)_ 安装 [Heroic 启动器](https://heroicgameslauncher.com/)。Heroic 让你运行那些不依赖反作弊的 Epic Games 作品，比如 OddSparks，另外还支持 GOG 和 Amazon Prime Gaming 的游戏。可惜这意味着没有 Fortnite，也没有 Rocket League —— 在 Tim Sweeney 转向 Linux 之前，这已经是最接近的程度了。

和 Lutris 一样，装游戏时会显得慢而且粗糙。给它点时间。
