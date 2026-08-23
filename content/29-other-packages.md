# 其他软件包

在官方仓库和 Arch User Repository（AUR）之间，Arch 拥有惊人丰富的软件包，几乎覆盖任何类型的软件。

用起来也再简单不过。要装一个新的 Arch 包，去 Omarchy Menu（`Super + Space`）的 _Install > Package_，输入你想要的包名。它会自动对全部包的列表做模糊筛选。（你也可以在终端里手动执行 `omarchy pkg add [package]`。）

AUR 同理，用 _Install > AUR_ 就行。只是记住 AUR 并没有经过 Arch 团队审核。它就像 RubyGems 或 npm，任何人都能上传。

想移除某个包，用 Omarchy Menu 的 _Remove > Package_。它会一并移除包、配置文件和依赖。（也可以手动执行 `omarchy pkg drop [package]`。）
