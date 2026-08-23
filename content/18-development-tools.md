# 开发工具

## 其他编辑器

Omarchy 默认带的是 [Neovim](https://neovim.io/)，但如果你想要更主流、更熟悉的东西，可以打开 Omarchy Menu（`Super + Space`），看 _Install > Editor_ 下的选项。那里列着 VSCode、Cursor、Zed、Sublime Text、Helix、Vim 和 Emacs。如果没找到你要的，去看看 _Install > Package_，说不定 Arch 官方仓库里有（如果没有，再试试 _Install > AUR_ 查一下 AUR）。

主题匹配对 `VSCode`、`Cursor`、`VSCodium` 和 `Helix` 提供支持。

系统级的默认编辑器在 `Setup > Defaults > Editor` 下设置。

## 开发环境

Omarchy 通过 Omarchy Menu（`Super + Space`）的 _Install > Development_ 板块支持搭建一大堆开发环境。你当然能找到 _Ruby on Rails_，还有 JavaScript 的三大运行时（Node.js、Bun、Deno），以及 Laravel、Symfony 这类流行的 PHP 框架。哦，Go、Rust、Python、Java、Elixir（带 Phoenix）、.NET、OCaml、Zig、Clojure 和 Scala 也都有。选择面非常广！

这些环境大多由 [Mise](https://mise.jdx.dev/) 管理。它是一个让你在同一台机器上安装并运行同一门语言的多个版本的工具。类似 Ruby 的 rbenv/rvm 或 Python 的 virtualenv，但它适用于一大堆不同的环境。

比如要装 Ruby，你会运行 `mise use -g ruby`，这会同时安装 Ruby 并把它设为全局默认。或者，如果你的项目里有 .ruby-version 文件，在项目根目录直接运行 `mise i` 就行。

## Docker

[Docker](https://www.docker.com/) 基本不用介绍了。它让你运行隔离的容器，而 Omarchy 会把把它跑好所需的一切都装上：Docker 本身、[Docker Compose](https://docs.docker.com/compose/)，以及让你以普通用户（而不是 root）运行 Docker 所需的用户组改动。

记得试试用 `Super + Shift + D` 打开 Lazydocker 命令，在一个漂亮的 TUI 里管理你的容器。

你可以通过 Omarchy Menu 的 _Install > Development > Docker DB_ 在 Docker 里搭起本地开发常用的那几个数据库。

## GitHub CLI

[GitHub CLI](https://cli.github.com/) 让你用 GitHub 账号认证，并用它克隆私有仓库。它以 mise 懒加载 stub 的形式接好了线，所以你第一次运行 `gh` 时它会自行安装。认证运行 `gh auth login`。之后就能用 `gh repo clone org/repo` 拉私有仓库了。

这条命令还能做一大堆其他 GitHub 操作。运行 `gh` 就能看到全部可能性。

还有一个懒安装的 stub `ghui`，用来在 TUI 里管理你的 pull request。另外 [lazygit](https://github.com/jesseduffield/lazygit) 是预装的，如果你也想用 TUI 驱动 git 本身的话。
