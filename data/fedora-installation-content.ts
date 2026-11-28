export const fedoraInstallationContent = {
  en: `Use Fedora's \`zoxide\` RPM on Fedora Workstation or another DNF-based edition. Install the package first, then initialize the shell that runs in your terminal.

Silverblue and Kinoite use a different host installation workflow. Packages installed with DNF in Toolbx are available to shells inside that container. [Fedora's Silverblue guide](https://docs.fedoraproject.org/en-US/fedora-silverblue/getting-started/)

## Install and check the Fedora package

~~~bash
sudo dnf install zoxide
rpm -q zoxide
command -v zoxide
zoxide --version
~~~

Fedora's package installs the binary at \`/usr/bin/zoxide\`. If \`rpm -q zoxide\` shows a package but \`command -v zoxide\` points into \`~/.local/bin\` or \`~/.cargo/bin\`, your shell is using another copy. Check which version you want before changing your PATH or uninstalling anything. The [Fedora package catalog](https://packages.fedoraproject.org/pkgs/rust-zoxide/zoxide/) lists versions by Fedora release.

On November 28, 2026, DNF installed \`zoxide-0.9.8-2.fc44.x86_64\` in an official Fedora 44 container. Bash, Zsh and Fish each recorded a directory and jumped back to it, and DNF removed the binary. [GitHub Actions test](https://github.com/jiankn/zoxide/actions/runs/46100165679)

## Initialize Bash, Zsh or Fish

Choose the line for your shell and put it near the end of its configuration file.

- **Bash**. Add \`eval "$(zoxide init bash)"\` to \`~/.bashrc\`.
- **Zsh**. Add \`eval "$(zoxide init zsh)"\` to \`~/.zshrc\`, after \`compinit\` if you use it.
- **Fish**. Add \`zoxide init fish | source\` to \`~/.config/fish/config.fish\`.

Open a new terminal and run \`type z\`. It should report a shell function. If \`zoxide --version\` works and \`type z\` fails, check that the new terminal is running the shell whose file you edited. See the [shell initialization guide](/blog/zoxide-init-guide/) for profile and hook checks.

## Verify that zoxide learns a visit

Run these lines one at a time in the new terminal. Wait for the prompt to return after entering the test directory so the shell hook has a chance to record it.

~~~bash
mkdir -p ~/zoxide-fedora-demo
cd ~/zoxide-fedora-demo
cd ~
zoxide query zoxide-fedora-demo
z zoxide-fedora-demo
pwd
~~~

The query and \`pwd\` should both show your test directory. If the query says \`no match found\`, check that the shell loaded the init line and that your exclusion rules allow the test directory. See [how to diagnose a missing match](/blog/troubleshooting-zoxide-no-match-found/).

## Add fzf for interactive selection

Plain \`z\` works with the RPM alone. To choose among several saved directories, install \`fzf\` with \`sudo dnf install fzf\` and run \`zi\` from an interactive terminal. The [fzf guide](/tutorials/fzf-integration/) shows how the picker works.

## Remove the Fedora package

To remove the Fedora RPM, delete the init line from your shell profile, then run \`sudo dnf remove zoxide\`. Check \`command -v zoxide\` in a new terminal, since an open Bash session can cache the old path. The directory history remains on disk. See the [uninstall guide](/tutorials/uninstall-zoxide/) if you also want to clear the history.`,
  zh: `Fedora Workstation 及其他通过 DNF 管理系统软件包的 Fedora 版本，可以直接安装 Fedora 提供的 zoxide RPM。装好程序后，再初始化终端当前使用的 Shell。

Silverblue 和 Kinoite 的宿主机有单独的安装流程。通过 DNF 装到 Toolbx 的包供该容器里的 Shell 使用。[Fedora Silverblue 入门文档](https://docs.fedoraproject.org/en-US/fedora-silverblue/getting-started/)

## 用 DNF 安装并检查软件包

~~~bash
sudo dnf install zoxide
rpm -q zoxide
command -v zoxide
zoxide --version
~~~

Fedora 软件包把可执行文件装到 \`/usr/bin/zoxide\`。如果 \`rpm -q zoxide\` 查到了包，但 \`command -v zoxide\` 指向 \`~/.local/bin\` 或 \`~/.cargo/bin\`，当前 Shell 找到的是另一份安装。先确认要用哪个版本，再调整 PATH 或卸载。[Fedora 软件包目录](https://packages.fedoraproject.org/pkgs/rust-zoxide/zoxide/)列出各 Fedora 版本对应的软件包。

2026 年 11 月 28 日，我们在官方 Fedora 44 容器中用 DNF 安装了 \`zoxide-0.9.8-2.fc44.x86_64\`。Bash、Zsh 和 Fish 都成功记录目录并跳回，DNF 也成功卸载了程序。[GitHub Actions 实测记录](https://github.com/jiankn/zoxide/actions/runs/46100165679)

## 初始化 Bash、Zsh 或 Fish

选当前使用的 Shell，把对应命令放到配置文件末尾附近。

- **Bash**，写入 \`~/.bashrc\`，命令为 \`eval "$(zoxide init bash)"\`
- **Zsh**，写入 \`~/.zshrc\`，命令为 \`eval "$(zoxide init zsh)"\`。如果用了 \`compinit\`，放在它之后
- **Fish**，写入 \`~/.config/fish/config.fish\`，命令为 \`zoxide init fish | source\`

新开一个终端，运行 \`type z\`，应显示 \`z\` 是 Shell 函数。如果 \`zoxide --version\` 有输出但 \`type z\` 失败，确认新终端用的是你刚才配置的 Shell。更多检查见 [Shell 初始化指南](/blog/zoxide-init-guide/)。

## 验证 zoxide 记住了目录

在新终端里逐行运行。进入测试目录后，等提示符重新出现，再输入下一条，给 Shell 钩子一次记录目录的机会。

~~~bash
mkdir -p ~/zoxide-fedora-demo
cd ~/zoxide-fedora-demo
cd ~
zoxide query zoxide-fedora-demo
z zoxide-fedora-demo
pwd
~~~

查询结果和 \`pwd\` 都应该显示测试目录。如果查询报 \`no match found\`，确认初始化行已经加载，并检查测试目录是否被排除规则拦住。可以继续看[找不到匹配目录的排查步骤](/blog/troubleshooting-zoxide-no-match-found/)。

## 用 fzf 交互选择目录

普通 \`z\` 装好 RPM 就能用。需要从多个历史目录中选择时，运行 \`sudo dnf install fzf\`，然后在交互终端中运行 \`zi\`。操作示例见 [fzf 指南](/tutorials/fzf-integration/)。

## 卸载 Fedora 软件包

卸载 Fedora RPM 时，先从 Shell 配置中删除初始化行，再运行 \`sudo dnf remove zoxide\`。已打开的 Bash 可能缓存了旧路径，建议在新终端里用 \`command -v zoxide\` 检查。目录历史仍保留在磁盘上。如果也想清除历史，可以按[完整卸载指南](/tutorials/uninstall-zoxide/)操作。`,
  ja: `Fedora Workstation など DNF でパッケージを管理する Fedora では、Fedora が配布する zoxide の RPM を使えます。パッケージを導入したら、端末で使うシェルを初期化します。

Silverblue と Kinoite ではホストへの導入手順が異なります。Toolbx で DNF を使って導入したパッケージは、そのコンテナ内のシェルで使います。[Fedora Silverblue の導入ガイド](https://docs.fedoraproject.org/en-US/fedora-silverblue/getting-started/)

## DNF でインストールして確認する

~~~bash
sudo dnf install zoxide
rpm -q zoxide
command -v zoxide
zoxide --version
~~~

Fedora のパッケージは実行ファイルを \`/usr/bin/zoxide\` に置きます。\`rpm -q zoxide\` にパッケージ名が出ても、\`command -v zoxide\` が \`~/.local/bin\` や \`~/.cargo/bin\` を指す場合は、シェルが別の実行ファイルを選んでいます。PATH の変更や削除の前に、使いたい版を確認してください。対応する版は [Fedora のパッケージ一覧](https://packages.fedoraproject.org/pkgs/rust-zoxide/zoxide/)で確認できます。

2026 年 11 月 28 日に Fedora 44 の公式コンテナで、DNF が \`zoxide-0.9.8-2.fc44.x86_64\` を導入することを確認しました。Bash、Zsh、Fish でディレクトリの記録と移動に成功し、DNF による削除も確認しました。[GitHub Actions の検証記録](https://github.com/jiankn/zoxide/actions/runs/46100165679)

## Bash、Zsh、Fish を初期化する

使っているシェルに合わせて、設定ファイルの末尾付近に次の行を追加します。

- **Bash** は \`~/.bashrc\` に \`eval "$(zoxide init bash)"\`
- **Zsh** は \`~/.zshrc\` に \`eval "$(zoxide init zsh)"\`。\`compinit\` を使う場合はその後に追加
- **Fish** は \`~/.config/fish/config.fish\` に \`zoxide init fish | source\`

新しい端末で \`type z\` を実行し、シェル関数として表示されることを確認します。\`zoxide --version\` は動くのに \`type z\` が失敗する場合は、編集した設定と新しい端末のシェルが一致しているかを確認してください。詳しくは [シェル初期化ガイド](/blog/zoxide-init-guide/)を参照してください。

## ディレクトリが記録されることを確認する

新しい端末で一行ずつ実行します。テスト用ディレクトリへ移動した直後は、フックが訪問を記録できるようにプロンプトが再表示されるまで待ちます。

~~~bash
mkdir -p ~/zoxide-fedora-demo
cd ~/zoxide-fedora-demo
cd ~
zoxide query zoxide-fedora-demo
z zoxide-fedora-demo
pwd
~~~

クエリの結果と \`pwd\` の両方に、テスト用ディレクトリが表示されます。\`no match found\` が出た場合は、初期化行が読み込まれ、除外ルールがテスト用ディレクトリを対象にしていないか確認します。[一致するディレクトリが見つからない場合の手順](/blog/troubleshooting-zoxide-no-match-found/)も参照してください。

## fzf で候補を選択する

通常の \`z\` は RPM の導入だけで使えます。履歴の候補から選びたい場合は \`sudo dnf install fzf\` を実行し、対話端末で \`zi\` を使います。操作例は [fzf ガイド](/tutorials/fzf-integration/)にあります。

## Fedora パッケージを削除する

RPM を削除するときはシェル設定の初期化行を消してから、\`sudo dnf remove zoxide\` を実行します。開いている Bash は古いパスを覚えている場合があるため、新しい端末で \`command -v zoxide\` を実行して確認します。訪問履歴はディスクに残ります。履歴も削除する場合は[アンインストールガイド](/tutorials/uninstall-zoxide/)を参照してください。`,
};
