# Shell 插件

Omarchy 桌面以一个长期存活的 Quickshell 进程运行，名叫 `omarchy-shell`，而你在屏幕上看到的几乎一切都是它里面的插件。顶栏是插件。从顶栏落下来的那些面板也是；emoji 选择器、剪贴板管理器这类全屏浮层是；Omarchy Menu 本身是；锁屏是；polkit 对话框是；那些盯着你电量、在夜里替你把屏幕调暖的无界面服务，也是。

这不只是实现细节。它意味着你可以关掉桌面的某些部件、把它们换掉，或者写你自己的 —— 全程不用碰 Omarchy 的一行源码。

第一方插件随 Omarchy 分发，位于 `$OMARCHY_PATH/shell/plugins/`。你自己加的任何东西 —— 你自己的实验，或者你从 GitHub 上淘来的 —— 位于 `~/.config/omarchy/plugins/`。启动时两者以同样方式被发现；唯一的区别是它们在磁盘上待的位置。

## 看看你都有些什么

```
omarchy plugin list
```

这会打印出每一个被发现的插件，附带它的 id、是否启用、是第一方还是第三方、它的 kinds，以及显示名。要喂给别的程序的话加上 `--json`。

插件 id 是带命名空间的。内置的都以 `omarchy.` 开头 —— `omarchy.clock`、`omarchy.network`、`omarchy.notifications` —— 而这个命名空间是保留的，所以第三方插件永远不可能占用它。

## 开与关

```
omarchy plugin enable omarchy.tailscale
omarchy plugin disable omarchy.weather
```

或者用菜单：_Setup > Plugins_ 下有 Enable、Disable、Add、Clone 和 Remove，每一项都带一个只列出对该操作有意义的插件的选择器。

启用状态存在 `~/.config/omarchy/shell.json` 里，两类插件的规则略有不同。第三方插件是「只要它的 id 出现在那个文件的某处就算启用」—— 作为顶栏布局条目、作为 `plugins[]` 里的一项，或者作为 `bar.id`。而那些不是顶栏组件的第一方插件恰恰相反：它们默认是开的，只有被列进 `disabledPlugins[]` 才会关掉。

完整顶栏插件根本没有「关」这个状态。顶栏永远有且只有一个，所以你是通过启用另一个来替换它。顶栏组件的摆放位置在[顶栏](05-the-top-bar.md)一章讲。

## 从 git 添加插件

第三方插件不过就是一个根目录带 `manifest.json` 的 git 仓库。

```
omarchy plugin add https://github.com/acme/omarchy-weather.git --enable
```

在动手之前，它会明明白白地告诉你：插件是以任意的、未沙箱化的代码形式运行在你那个长期存活的 shell 进程里的；然后把 URL 给你看，请你确认。请认真对待这一点。插件不是配置文件 —— 它是与你会话同寿的代码，能够到你用户账号能够到的一切。只添加你愿意运行的仓库，并且在启用之前先把它们读一遍。

确认之后，它会把仓库克隆到一个暂存目录、校验 manifest；如果已有别的插件占用了那个 id 就拒绝安装；否则把它移进 `~/.config/omarchy/plugins/<id>/`。不加 `--enable` 的话它会问你是否现在就启用，你可以说不，先去读代码。它从不运行插件里的任何东西，从不执行安装钩子，也从不索要 sudo —— 它只是克隆文件、检查 manifest，然后通过 IPC 拨一个开关。

更新就是对同一份检出做一次 fast-forward 拉取：

```
omarchy plugin update acme.weather
omarchy plugin update
```

不带 id 时，它会更新你所有由 git 管理的插件。它会在应用之前把 diff 给你看；如果你有本地改动导致没法 fast-forward，它会拒绝更新；而如果新版本校验失败，它会回滚。

```
omarchy plugin remove acme.weather
```

移除会先禁用插件，然后：如果它是 git 检出就删掉（仓库还在上游），如果是符号链接就解开链接。而一个手工做的、没有 git 仓库的插件目录，则会被移动到插件目录内一个带时间戳的备份里，而不是被直接删除。

## 克隆内置插件来改它

这是我最喜欢的部分。如果你想改某个内置组件的行为，别去编辑 `$OMARCHY_PATH` 下的文件 —— 那些属于软件包，下次更新会把它们覆盖掉。克隆它：

```
omarchy plugin clone omarchy.clock
```

这会把整个插件复制到 `~/.config/omarchy/plugins/dhh.clock`（用的是你的用户名，不是我的），重命名为 "My Clock"，启用它，并让 shell 从内置版切换到你这份副本 —— 同时保留原顶栏组件的位置和设置。加上 `--edit` 会立刻用你的 `$EDITOR` 打开新目录，菜单里的 _Setup > Plugins > Clone Plugin_ 帮你做的就是这件事。

用户名前缀让你这份克隆的 id 归你所有，所以分享出去也不会和别人撞车。原来发往那个内置 id 的调用会被路由到你的克隆，所以任何引用了 `omarchy.clock` 的东西都不需要改。而如果你把它改砸了，`omarchy plugin remove dhh.clock` 就能把内置版放回来。

在 `~/.config/omarchy/plugins/` 下的任何位置保存文件都会自动重载插件代码，所以你可以让编辑器开着，看着自己的改动一个个落地。

## 写你自己的

一个插件就是一个包含 `manifest.json` 和一些 QML 的目录。manifest 声明 `schemaVersion: 1`、一个 `id`、`name`、`version`、一个或多个 `kinds`，以及一个 `entryPoints` 对象，为每种 kind 指向对应的 QML 文件：

| Kind | 是什么 |
|------|------------|
| `bar-widget` | 一个当前顶栏可以放进某一段里的组件 |
| `panel` | 一个常驻或按需唤出的浮动窗口 |
| `overlay` | 一个全屏浮层 |
| `menu` | 一个按需唤出的菜单界面 |
| `service` | 一个没有 UI 的无头单例 |
| `bar` | 一个替换内置顶栏的完整顶栏 |

一个插件可以同时声明多种 kind —— 媒体插件既是 `service` 又是 `bar-widget`。顶栏组件还会多一个 `barWidget` 块，含显示名、分类、可选的 `defaultSection`，以及 `allowMultiple`（说明顶栏上放多个是否说得通）。大多数组件把它设为 `false`；间隔符和指示器设为 `true`。

发布任何东西之前，先检查一下：

```
omarchy plugin validate ./my-plugin
```

它跑的是 shell 在加载时所做的同一批检查：schema 版本、必填字段、id 未占用保留空间、entry point 是安全的相对路径且确实存在、你声明的每种 kind 都有对应的 entry point，以及目录内任何地方都没有符号链接。

想了解全貌，源码就是文档：Omarchy 仓库里的 `shell/README.md` 讲了 manifest schema、shell 的 IPC 约定，以及 `shell.json` 的确切结构；`shell/plugins/README.md` 则列出了每一个第一方插件及其 id、kinds 和 entry point。

## 把你的作品分享出去

做出你满意的东西之后，把它放进一个公开的 git 仓库。整个分发机制就是这样 —— 任何人只要对着你的 URL 跑一下 `omarchy plugin add`，几秒钟就能用上。

为了让别人真的找得到它，去 [omarchyplugins.com](https://omarchyplugins.com) 登记一下。那是 Omarchy shell 插件的社区目录，也是你琢磨「我要写的这个组件是不是已经有人做过了」时该去的第一个地方。动手之前先去逛逛！
