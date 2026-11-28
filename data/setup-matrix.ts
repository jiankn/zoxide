// 配置生成器的数据：系统 × Shell × 选项 → 配置命令 + 测试回执。
// 回执只引用站内已有实测（各安装教程与 /evidence/ 归档），没测过的组合不写回执。

import { words } from './task-guides';

export type OsId = 'macos' | 'ubuntu' | 'windows' | 'arch' | 'nixos';
export type ShellId = 'zsh' | 'bash' | 'fish' | 'powershell';

export interface SetupChoice {
  os: OsId;
  shell: ShellId;
  replaceCd: boolean;
  fzf: boolean;
}

export const osList: { id: OsId; name: string; shells: ShellId[]; guide: string }[] = [
  { id: 'macos', name: 'macOS', shells: ['zsh', 'bash', 'fish'], guide: '/tutorials/install-macos' },
  { id: 'ubuntu', name: 'Ubuntu', shells: ['bash', 'zsh', 'fish'], guide: '/tutorials/install-ubuntu' },
  { id: 'windows', name: 'Windows', shells: ['powershell'], guide: '/tutorials/install-windows' },
  { id: 'arch', name: 'Arch Linux', shells: ['bash', 'zsh', 'fish'], guide: '/tutorials/install-arch-nixos' },
  { id: 'nixos', name: 'NixOS', shells: ['bash', 'zsh'], guide: '/tutorials/install-arch-nixos' },
];

export const shellNames: Record<ShellId, string> = { zsh: 'zsh', bash: 'bash', fish: 'fish', powershell: 'PowerShell' };

export const defaultChoice: SetupChoice = { os: 'macos', shell: 'zsh', replaceCd: false, fzf: false };

// URL 参数 → 合法的选择；不认识的值回落到默认
export function parseChoice(params: Record<string, string | string[] | undefined>): SetupChoice {
  const one = (k: string) => (Array.isArray(params[k]) ? params[k]![0] : params[k]) as string | undefined;
  const os = osList.find(o => o.id === one('os'));
  const platform = os ?? osList[0];
  const shell = platform.shells.find(s => s === one('shell')) ?? platform.shells[0];
  return { os: platform.id, shell, replaceCd: one('cd') === '1', fzf: one('fzf') === '1' };
}

export function choiceQuery(c: SetupChoice) {
  const q = new URLSearchParams({ os: c.os, shell: c.shell });
  if (c.replaceCd) q.set('cd', '1');
  if (c.fzf) q.set('fzf', '1');
  return q.toString();
}

const installCommands: Record<OsId, string> = {
  macos: 'brew install zoxide',
  ubuntu: 'curl -sSfL https://raw.githubusercontent.com/ajeetdsouza/zoxide/main/install.sh | sh',
  windows: 'winget install ajeetdsouza.zoxide',
  arch: 'sudo pacman -Syu\nsudo pacman -S zoxide',
  nixos: '',
};

const fzfCommands: Record<OsId, string> = {
  macos: 'brew install fzf',
  ubuntu: 'sudo apt install fzf',
  windows: 'winget install junegunn.fzf',
  arch: 'sudo pacman -S fzf',
  nixos: '',
};

export function profileFile(os: OsId, shell: ShellId) {
  if (shell === 'powershell') return '$PROFILE';
  if (shell === 'fish') return '~/.config/fish/config.fish';
  if (shell === 'zsh') return '~/.zshrc';
  return os === 'macos' ? '~/.bash_profile' : '~/.bashrc';
}

export function initLine(shell: ShellId, replaceCd: boolean) {
  const flag = replaceCd ? ' --cmd cd' : '';
  if (shell === 'fish') return `zoxide init${flag} fish | source`;
  if (shell === 'powershell') return `Invoke-Expression (& { (zoxide init${flag} powershell | Out-String) })`;
  return `eval "$(zoxide init${flag} ${shell})"`;
}

function nixosConfig(c: SetupChoice) {
  const lines = ['programs.zoxide.enable = true;'];
  if (c.replaceCd) lines.push('programs.zoxide.flags = [ "--cmd" "cd" ];');
  if (c.shell === 'zsh') lines.push('programs.zsh.enable = true;');
  if (c.fzf) lines.push('environment.systemPackages = [ pkgs.fzf ];');
  return lines.join('\n');
}

export interface Stop {
  id: 'install' | 'hook' | 'check' | 'visit' | 'jump';
  title: string;
  lead: string;
  code: string;
  note?: string;
}

export function buildStops(c: SetupChoice, locale: string): Stop[] {
  const t = (en: string, zh: string, ja: string) => words(locale, en, zh, ja);
  const z = c.replaceCd ? 'cd' : 'z';
  const zi = c.replaceCd ? 'cdi' : 'zi';
  const pwsh = c.shell === 'powershell';
  // Return to a real prompt between these blocks so prompt-based hooks can record the visit.
  const visit = pwsh
    ? '$key = [guid]::NewGuid().ToString("N")\n$demo = New-Item -ItemType Directory -Path "$HOME/zoxide-check-$key"\nSet-Location $demo.FullName'
    : c.shell === 'fish'
      ? 'set demo (mktemp -d "$HOME/zoxide-check.XXXXXXXX")\nset key (string split -r -m 1 . "$demo")[-1]\ncd "$demo"'
      : 'demo=$(mktemp -d "$HOME/zoxide-check.XXXXXXXX")\nkey=${demo##*.}\ncd "$demo"';
  const goHome = pwsh ? 'Set-Location $HOME' : 'cd "$HOME"';
  const location = pwsh ? 'Get-Location' : 'pwd';
  const verifyLearning: Stop[] = [
    { id: 'visit', title: t('Visit a new folder', '进入一个新目录', '新しいディレクトリに移動'),
      lead: t('In an interactive terminal, run this block to create a unique test folder under your home directory. Wait until the prompt returns there before continuing.',
        '在交互终端运行这一组命令，在主目录下新建一个名称唯一的测试目录。等新目录的提示符出现，再做下一步。',
        '対話シェルで実行すると、ホームに一意の名前のテスト用ディレクトリができます。その中でプロンプトが再表示されたら次へ進みます。'),
      code: visit },
    { id: 'jump', title: t('Check that zoxide learned the visit', '验证 zoxide 是否记住了刚才的访问', '訪問が記録されたか確認'),
      lead: t('Run this in the same terminal. The query and the final location should show the same new folder. If the query says “no match found”, check that the shell hook is active and the folder is outside your exclusion rules.',
        '在同一终端执行。查询结果和跳转后的位置应指向刚创建的目录。若查询显示 no match found，请检查 Shell 的记录钩子是否生效，以及该目录是否被排除。',
        '同じ端末で実行します。検索結果と移動先が、先ほど作成したディレクトリなら成功です。no match found が出たらフックと除外設定を確認してください。'),
      code: [goHome, 'zoxide query "$key"', `${z} "$key"`, location].join('\n'),
      note: c.fzf ? t(`To check the picker separately, return home and run ${zi}. Choose the new folder and confirm its path.`,
        `要单独验证选择器，先回到主目录，再运行 ${zi}。选择刚创建的目录，核对跳转位置。`,
        `選択画面の確認はホームに戻ってから ${zi} を実行し、先ほどのディレクトリを選んで移動先を確認します。`) : undefined },
  ];

  if (c.os === 'nixos') {
    return [
      { id: 'install', title: t('Add zoxide to your configuration', '在系统配置里启用 zoxide', '設定に zoxide を追加'),
        lead: t('Put these lines in /etc/nixos/configuration.nix. The module installs zoxide and loads it in your shell.', '把下面几行加入 /etc/nixos/configuration.nix。这个模块会安装 zoxide，并在 Shell 里加载它。', '/etc/nixos/configuration.nix に追加します。モジュールが zoxide を導入し、シェルで読み込みます。'),
        code: nixosConfig(c) },
      { id: 'hook', title: t('Apply the configuration', '应用配置', '設定を適用'),
        lead: t('No profile line is needed on NixOS. Rebuild, then log in again or open a new terminal.', 'NixOS 不用手动改 profile。重建系统后重新登录或打开新终端。', 'NixOS では profile への追記は不要です。再構築後、ログインし直すか新しいターミナルを開きます。'),
        code: 'sudo nixos-rebuild switch' },
      { id: 'check', title: t('Check it loaded', '确认已经加载', '読み込みを確認'),
        lead: t(`You should see that ${z} is a function.`, `应该看到 ${z} 是一个 Shell 函数。`, `${z} がシェル関数として表示されれば成功です。`),
        code: `zoxide --version\ntype ${z}` },
      ...verifyLearning,
    ];
  }

  const install = installCommands[c.os] + (c.fzf ? `\n${fzfCommands[c.os]}` : '');
  const profile = profileFile(c.os, c.shell);
  const hookLead = pwsh
    ? t('Open your profile, add this line at the end, and save. The first command creates the profile if it does not exist yet.', '打开 profile，在末尾加上这一行并保存。第一条命令会在 profile 不存在时先创建它。', 'profile を開き、末尾に以下を追加して保存します。最初のコマンドは profile がない場合に作成します。')
    : t(`Add the following to the end of ${profile}.`, `把下面的配置加到 ${profile} 的末尾。`, `${profile} の末尾に以下を追加します。`)
      + (c.shell === 'zsh' ? t(' If you use completions, put it after compinit.', ' 如果开启了补全，放在 compinit 之后。', ' 補完を使う場合は compinit の後に置きます。') : '')
      + (c.os === 'macos' && c.shell === 'bash' ? t(' macOS opens login shells, which read ~/.bash_profile; if yours sources ~/.bashrc, the line can go there instead.', ' macOS 的终端默认开登录 Shell，读的是 ~/.bash_profile；如果它会加载 ~/.bashrc，也可以写在 ~/.bashrc。', ' macOS のターミナルはログインシェルで ~/.bash_profile を読みます。そこから ~/.bashrc を読み込むなら ~/.bashrc でも構いません。') : '');
  const ubuntuPath = c.shell === 'fish'
    ? 'if not command -q zoxide; and test -x "$HOME/.local/bin/zoxide"\n    fish_add_path "$HOME/.local/bin"\nend\n'
    : 'if ! command -v zoxide >/dev/null && [ -x "$HOME/.local/bin/zoxide" ]; then\n  export PATH="$HOME/.local/bin:$PATH"\nfi\n';
  const hookCode = pwsh
    ? `if (!(Test-Path $PROFILE)) { New-Item -ItemType File -Path $PROFILE -Force | Out-Null }\nnotepad $PROFILE\n\n# ${t('line to add', '要添加的一行', '追加する行')}:\n${initLine(c.shell, c.replaceCd)}`
    : (c.os === 'ubuntu' ? ubuntuPath : '') + initLine(c.shell, c.replaceCd);
  const check = pwsh ? `zoxide --version\nGet-Command ${z} | Select-Object CommandType, Name, Definition` : c.shell === 'fish' ? `zoxide --version\nfunctions ${z}` : `zoxide --version\ntype ${z}`;
  return [
    { id: 'install', title: t('Install the binary', '安装程序', '本体を導入'),
      lead: c.os === 'ubuntu'
        ? t('The upstream install script. Debian and Ubuntu repositories may ship an older zoxide; review the script first if your policy requires it.', '官方安装脚本。Debian、Ubuntu 软件源里的 zoxide 可能较旧；如有安全要求，先阅读脚本再运行。', '公式のインストールスクリプトです。Debian/Ubuntu のリポジトリ版は古いことがあります。必要なら実行前に内容を確認してください。')
        : t('Puts the zoxide program on your PATH. Reopen the terminal afterwards.', '把 zoxide 程序装到 PATH 里。装完重新打开终端。', 'zoxide を PATH 上に導入します。終わったらターミナルを開き直します。'),
      code: install,
      note: c.fzf && c.os === 'ubuntu' ? t('Ubuntu 24.04 apt supplied fzf 0.44.1 in our Ubuntu guide. Upstream recommends 0.51.0 or newer; check fzf --version if the picker fails.',
        'Ubuntu 指南的 24.04 环境中 apt 提供 fzf 0.44.1。上游建议 0.51.0 或更新版本；若选择器打不开，可用 fzf --version 核对。',
        'Ubuntu ガイドの 24.04 環境では apt 版 fzf は 0.44.1 でした。上流の推奨は 0.51.0 以降です。開かない場合は fzf --version を確認してください。') : undefined },
    { id: 'hook', title: t(`Hook it into ${shellNames[c.shell]}`, `接入 ${shellNames[c.shell]}`, `${shellNames[c.shell]} に組み込む`), lead: hookLead, code: hookCode },
    { id: 'check', title: t('Check it loaded', '确认已经加载', '読み込みを確認'),
      lead: pwsh
        ? t(`Open a new PowerShell window. Get-Command should show Alias ${z} with Definition __zoxide_z.`,
          `打开新的 PowerShell 窗口。Get-Command 应显示 Alias，名称为 ${z}，Definition 为 __zoxide_z。`,
          `新しい PowerShell ウィンドウを開きます。Get-Command の種類が Alias、名前が ${z}、Definition が __zoxide_z なら読み込み済みです。`)
        : t(`Open a new terminal first. A version number means the program works; ${z} should be reported as a shell function.`, `先打开一个新终端。能显示版本号说明程序没问题；${z} 应显示为 Shell 函数。`, `新しいターミナルで実行します。版番号が出れば本体は動いています。${z} はシェル関数と表示されるはずです。`),
      code: check },
    ...verifyLearning,
  ];
}

export interface Receipt {
  where: string;
  zoxide: string;
  shell: string;
  date: string;
  record: string;
  recordLabel: 'guide' | 'evidence';
  caveat?: { en: string; zh: string; ja: string };
}

// 键：系统/Shell。数据与对应教程的“测试环境”表一致。
const receipts: Record<string, Receipt> = {
  'macos/zsh': { where: 'macOS 26.7.2 arm64 · Homebrew 7.0.11', zoxide: '0.10.0', shell: 'zsh 5.9', date: '2026-11-08', record: '/evidence/2026-11-08/macos.json', recordLabel: 'evidence' },
  'macos/bash': { where: 'macOS 26.7.2 arm64 · Homebrew 7.0.11', zoxide: '0.10.0', shell: 'bash 3.2.57', date: '2026-11-08', record: '/evidence/2026-11-08/macos.json', recordLabel: 'evidence' },
  'windows/powershell': { where: 'Windows 11 Pro 23H2 (22631) · winget', zoxide: '0.10.0', shell: 'PowerShell 7.6.9', date: '2026-11-08', record: '/evidence/2026-11-08/windows.json', recordLabel: 'evidence' },
  'ubuntu/bash': { where: 'ubuntu:24.04 container · install script', zoxide: '0.10.0', shell: 'bash 5.2.21', date: '2026-11-08', record: '/evidence/2026-11-08/ubuntu.json', recordLabel: 'evidence' },
  'ubuntu/zsh': { where: 'ubuntu:24.04 container · install script', zoxide: '0.10.0', shell: 'zsh 5.9', date: '2026-11-08', record: '/evidence/2026-11-08/ubuntu.json', recordLabel: 'evidence' },
  'ubuntu/fish': { where: 'ubuntu:24.04 container', zoxide: '0.10.0', shell: 'fish 3.7.0', date: '2026-10-08', record: '/evidence/2026-10-08/command-init.json', recordLabel: 'evidence' },
  'arch/bash': { where: 'archlinux:base container · pacman', zoxide: '0.10.0', shell: 'bash 5.3.20', date: '2026-10-09', record: '/evidence/2026-10-09/arch-nixos.json', recordLabel: 'evidence' },
  'arch/zsh': { where: 'archlinux:base container · pacman', zoxide: '0.10.0', shell: 'zsh 5.9.2', date: '2026-10-09', record: '/evidence/2026-10-09/arch-nixos.json', recordLabel: 'evidence' },
  'nixos/bash': { where: 'NixOS 26.05 VM · system module', zoxide: '0.9.9', shell: 'bash 5.3.9', date: '2026-10-09', record: '/evidence/2026-10-09/arch-nixos.json', recordLabel: 'evidence' },
  'nixos/zsh': { where: 'NixOS 26.05 VM · system module', zoxide: '0.9.9', shell: 'zsh 5.9.1', date: '2026-10-09', record: '/evidence/2026-10-09/arch-nixos.json', recordLabel: 'evidence' },
};

export function receiptFor(c: SetupChoice): Receipt | null {
  const r = receipts[`${c.os}/${c.shell}`];
  if (!r || !c.fzf) return r ?? null;
  if (c.os === 'windows') return { ...r, caveat: {
    en: 'This Windows run verified the PowerShell aliases. fzf was absent, so the picker was not exercised.',
    zh: '这次 Windows 实测确认了 PowerShell 别名。当时没有安装 fzf，回执未覆盖选择器。',
    ja: 'この Windows 環境では PowerShell のエイリアスを確認しました。fzf は未導入のため、選択画面は未検証です。',
  } };
  return { ...r, caveat: {
    en: 'This shell record covers initialization. Picker results for the selected options are unverified here. Use the picker check in the final step.',
    zh: '这份回执记录了 Shell 初始化。所选选项下的 fzf 选择器效果待验证，可按最后一步自行检查。',
    ja: 'この記録の対象はシェルの初期化です。選択したオプションでの fzf 選択画面は未確認です。最終手順で動作を確認できます。',
  } };
}

// 测试矩阵：所有组合的状态
export function matrixRows() {
  return osList.map(o => ({
    os: o,
    cells: (['zsh', 'bash', 'fish', 'powershell'] as ShellId[]).map(s => ({
      shell: s,
      available: o.shells.includes(s),
      receipt: receipts[`${o.id}/${s}`] ?? null,
    })),
  }));
}
