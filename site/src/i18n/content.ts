/**
 * Site copy. Both locales share one typed contract so a missing key fails
 * at build time instead of shipping a half-translated page.
 */

export type Locale = "zh" | "en";

export const OG_IMAGE = "/images/app-icon.png";

export const LINKS = {
  repo: "https://github.com/Luvisdaisy/HTools",
  releases: "https://github.com/Luvisdaisy/HTools/releases",
  release: "https://github.com/Luvisdaisy/HTools/releases/tag/v0.3.0",
  dmg: "https://github.com/Luvisdaisy/HTools/releases/download/v0.3.0/HTools-0.3.0-universal.dmg",
  install: "https://github.com/Luvisdaisy/HTools/blob/main/INSTALL.md",
  usage: "https://github.com/Luvisdaisy/HTools/blob/main/docs/usage.md",
  changelog: "https://github.com/Luvisdaisy/HTools/blob/main/CHANGELOG.md",
  privacy: "https://github.com/Luvisdaisy/HTools/blob/main/PRIVACY.md",
  license: "https://github.com/Luvisdaisy/HTools/blob/main/LICENSE",
  issues: "https://github.com/Luvisdaisy/HTools/issues",
  contributing: "https://github.com/Luvisdaisy/HTools/blob/main/CONTRIBUTING.md",
} as const;

export interface Line {
  text: string;
  /** Renders a measured baseline under this line. */
  mark?: boolean;
}

export interface SpecRow {
  kicker: string;
  title: string;
  body: string;
  spec: string;
  figure: { src: string; alt: string; caption: string };
}

export interface Content {
  lang: string;
  meta: { title: string; description: string; ogLocale: string };
  nav: {
    brand: string;
    links: { href: string; label: string }[];
    download: string;
    switchLabel: string;
    sectionLabel: string;
    footerLabel: string;
    currentLabel: string;
    otherLabel: string;
    otherHref: string;
    otherLang: string;
    skip: string;
  };
  hero: {
    kicker: string;
    lines: Line[];
    lede: string;
    primary: string;
    secondary: string;
    fineprint: string;
    chips: string[];
  };
  specimen: {
    region: string;
    widthLabel: string;
    heightLabel: string;
    autoLabel: string;
    autoHint: string;
    reset: string;
    unit: string;
    windowTitle: string;
    onNote: string;
    offNote: string;
    caption: string;
  };
  finder: SpecRow;
  keyboard: {
    kicker: string;
    title: string;
    body: string;
    facts: string[];
    fineprint: string;
    figure: { src: string; alt: string; caption: string };
  };
  login: SpecRow;
  permissions: SpecRow;
  privacy: {
    kicker: string;
    title: string;
    body: string;
    rows: { label: string; value: string }[];
  };
  install: {
    kicker: string;
    title: string;
    steps: { index: string; title: string; body: string }[];
    after: string;
    note: string;
    linkLabel: string;
  };
  wish: {
    kicker: string;
    title: string;
    body: string;
    links: { href: string; label: string }[];
  };
  footer: {
    tagline: string;
    links: { href: string; label: string }[];
    legal: string;
    backToTop: string;
  };
}

const zh: Content = {
  lang: "zh-Hans",
  meta: {
    title: "HTools — macOS 菜单栏小工具",
    description:
      "设一次宽高，之后每个新打开的访达窗口都按这个尺寸出现。也可以随时把笔记本自带的键盘暂时关掉。免费、不用注册、不上网。",
    ogLocale: "zh_CN",
  },
  nav: {
    brand: "HTools",
    links: [
      { href: "#finder", label: "功能" },
      { href: "#install", label: "安装" },
    ],
    download: "下载",
    switchLabel: "切换语言",
    sectionLabel: "页面导航",
    footerLabel: "页脚",
    currentLabel: "中文",
    otherLabel: "EN",
    otherHref: "/en/",
    otherLang: "en",
    skip: "跳到主要内容",
  },
  hero: {
    kicker: "macOS 菜单栏小工具",
    lines: [{ text: "新开的文件夹窗口，" }, { text: "都按你的大小。", mark: true }],
    lede: "设一次宽高，之后每个新打开的访达窗口都按这个尺寸出现。也可以随时把笔记本自带的键盘暂时关掉。",
    primary: "免费下载 macOS 版",
    secondary: "查看源码",
    fineprint: "不用注册 · 不上网 · 不收集任何数据",
    chips: ["macOS 13 及以上", "近几年的 Mac 都能装"],
  },
  specimen: {
    region: "访达窗口尺寸示意",
    widthLabel: "宽度",
    heightLabel: "高度",
    autoLabel: "新窗口都用这个大小",
    autoHint: "已经打开的窗口不受影响",
    reset: "恢复默认 1000 × 700",
    unit: "pt",
    windowTitle: "访达",
    onNote: "之后新开的窗口会用这个大小。",
    offNote: "已关闭：新窗口还是系统默认大小。",
    caption: "改一改上面的数字，看看不同大小大概是什么样。",
  },
  finder: {
    kicker: "访达窗口",
    title: "设一次，以后都这么大。",
    body:
      "在菜单栏里设好宽高，之后每个新打开的文件夹窗口都按这个大小出现。已经打开的窗口、你手动拖过的尺寸，都不会被改动。",
    spec: "只对新窗口生效 · 随时可以关掉",
    figure: {
      src: "/images/finder.png",
      alt: "HTools 的访达窗口设置界面：宽度与高度两个输入框，下面是「新窗口都用这个大小」开关。",
      caption: "界面预览（示例数据）",
    },
  },
  keyboard: {
    kicker: "内置键盘",
    title: "笔记本键盘，总被误碰？",
    body:
      "打开开关，笔记本自带的键盘就暂时不响应。点一下开关、退出程序、合上盖子或让 Mac 睡眠，都会自动恢复。",
    facts: ["不需要外接键盘", "外接键盘断开也不会自己恢复", "退出或睡眠自动恢复"],
    fineprint: "电源键和 Touch ID 不受影响。",
    figure: {
      src: "/images/keyboard.png",
      alt: "HTools 的键盘控制界面：列出内置键盘和外接键盘，下面是「禁用内置键盘」开关。",
      caption: "界面预览（示例数据）",
    },
  },
  login: {
    kicker: "开机自启",
    title: "开机后自己在角落里等着。",
    body: "在「通用设置」里打开开关，之后每次开机，它都会在屏幕右上角待命。默认关闭。",
    spec: "默认关闭 · 开机不会自动锁键盘",
    figure: {
      src: "/images/general.png",
      alt: "HTools 的通用设置界面：一个「登录时启动」开关。",
      caption: "界面预览（示例数据）",
    },
  },
  permissions: {
    kicker: "权限",
    title: "第一次打开，要开三个权限。",
    body:
      "辅助功能、输入监控和键盘服务都在同一页，跟着点就行。装服务时需要输入一次电脑密码，之后就不再需要。「输入监控」只用来判断键盘状态，不记录你打的字。",
    spec: "三项都在同一页 · 只输一次密码",
    figure: {
      src: "/images/permissions.png",
      alt: "HTools 的权限设置界面：逐行列出辅助功能、输入监控和键盘服务，各自带头授权按钮。",
      caption: "界面预览（示例数据）",
    },
  },
  privacy: {
    kicker: "数据",
    title: "它不上网。",
    body: "没有账号，不联网，也不统计你的使用。你打的字、打开的文件，它都不会记录，也不会传到任何地方。",
    rows: [
      { label: "账号", value: "无" },
      { label: "网络请求", value: "无" },
      { label: "使用统计", value: "无" },
      { label: "按键记录", value: "无" },
    ],
  },
  install: {
    kicker: "安装",
    title: "三步装好。",
    steps: [
      {
        index: "01",
        title: "下载后打开",
        body: "点上面的下载按钮，双击下载好的文件，会弹出一个安装窗口。",
      },
      {
        index: "02",
        title: "拖进「应用程序」",
        body: "把 HTools 拖到旁边的「应用程序」文件夹，关掉这个窗口，再从「启动台」打开它。",
      },
      {
        index: "03",
        title: "开三个权限",
        body: "按页面提示点完三项，就可以开始用了。",
      },
    ],
    after: "装好后，屏幕右上角会出现 HTools 的小图标，点它就能设置。",
    note:
      "第一次打开时，Mac 可能提示「无法验证开发者」。这是因为我们没有购买苹果的付费认证，不是文件有问题。在图标上点右键 →「打开」→ 再点一次「打开」，只需要做一次。",
    linkLabel: "安装与更新说明",
  },
  wish: {
    kicker: "反馈",
    title: "想要什么新功能？",
    body:
      "在 GitHub 上提个 issue 告诉我，或者直接来一起开发。工具还在早期，你的想法很可能变成下个版本的功能。",
    links: [
      { href: LINKS.issues, label: "提个 issue" },
      { href: LINKS.contributing, label: "参与开发" },
    ],
  },
  footer: {
    tagline: "新窗口按你的大小打开，内置键盘按需关掉。",
    links: [
      { href: LINKS.repo, label: "GitHub 仓库" },
      { href: LINKS.releases, label: "版本发布" },
      { href: LINKS.usage, label: "使用指南" },
      { href: LINKS.changelog, label: "更新记录" },
      { href: LINKS.privacy, label: "隐私说明" },
      { href: LINKS.license, label: "MIT 许可证" },
    ],
    legal: "HTools 0.3.0 · Finder 与 macOS 为 Apple 商标，本项目与 Apple 无关联。",
    backToTop: "回到顶部",
  },
};

const en: Content = {
  lang: "en",
  meta: {
    title: "HTools — a small macOS menu bar app",
    description:
      "Set a width and height once. Every new Finder window opens at that size. You can also switch the built-in keyboard off for a while. Free, no account, no network.",
    ogLocale: "en_US",
  },
  nav: {
    brand: "HTools",
    links: [
      { href: "#finder", label: "Features" },
      { href: "#install", label: "Install" },
    ],
    download: "Download",
    switchLabel: "Change language",
    sectionLabel: "Sections",
    footerLabel: "Footer",
    currentLabel: "EN",
    otherLabel: "中文",
    otherHref: "/",
    otherLang: "zh-Hans",
    skip: "Skip to content",
  },
  hero: {
    kicker: "A small macOS menu bar app",
    lines: [{ text: "New Finder windows," }, { text: "exactly your size.", mark: true }],
    lede:
      "Set a width and height once, and every new Finder window opens at that size. You can also switch the built-in keyboard off for a while.",
    primary: "Download free for macOS",
    secondary: "View source",
    fineprint: "No sign-up · No network · No data collected",
    chips: ["macOS 13 or later", "Works on recent Macs"],
  },
  specimen: {
    region: "Finder window dimension preview",
    widthLabel: "Width",
    heightLabel: "Height",
    autoLabel: "Use for new windows",
    autoHint: "Open windows stay as they are",
    reset: "Reset to 1000 × 700",
    unit: "pt",
    windowTitle: "Finder",
    onNote: "New windows will use this size.",
    offNote: "Off — new windows keep the system default.",
    caption: "Change the numbers above to see what different sizes look like.",
  },
  finder: {
    kicker: "Finder windows",
    title: "Set it once. Every window after that.",
    body:
      "Choose a width and height in the menu bar. Every new Finder window opens at that size. Windows that are already open, or that you resized by hand, stay as they are.",
    spec: "New windows only · Can be turned off",
    figure: {
      src: "/images/finder.png",
      alt: "HTools Finder settings: width and height fields above a “Use this size for new windows” switch.",
      caption: "Interface preview (sample data)",
    },
  },
  keyboard: {
    kicker: "Built-in keyboard",
    title: "Keep the laptop keyboard out of the way.",
    body:
      "Turn the switch on and the built-in keyboard stops responding. Turning it off, quitting the app, closing the lid or sleeping the Mac all bring it back.",
    facts: [
      "No external keyboard needed",
      "Stays off if the external one disconnects",
      "Back on after quit or sleep",
    ],
    fineprint: "The power key and Touch ID are not affected.",
    figure: {
      src: "/images/keyboard.png",
      alt: "HTools keyboard control: built-in and external keyboards listed, with a “Disable built-in keyboard” switch.",
      caption: "Interface preview (sample data)",
    },
  },
  login: {
    kicker: "Launch at login",
    title: "Waiting in the corner after you log in.",
    body: "Turn it on in General settings. After each login it waits in the menu bar. Off by default.",
    spec: "Off by default · Does not re-lock the keyboard at login",
    figure: {
      src: "/images/general.png",
      alt: "HTools General settings with a start-at-login switch.",
      caption: "Interface preview (sample data)",
    },
  },
  permissions: {
    kicker: "Permissions",
    title: "Three permissions on first launch.",
    body:
      "Accessibility, Input Monitoring and the keyboard service are all on one page — just follow the prompts. Installing the service asks for your password once. Input Monitoring only checks whether the keyboard can be controlled; what you type is never recorded.",
    spec: "All three on one page · One password",
    figure: {
      src: "/images/permissions.png",
      alt: "HTools Permissions page listing Accessibility, Input Monitoring and the keyboard service with their buttons.",
      caption: "Interface preview (sample data)",
    },
  },
  privacy: {
    kicker: "Data",
    title: "It never goes online.",
    body:
      "No account, no network, no usage tracking. It does not record what you type or which files you open, and never sends them anywhere.",
    rows: [
      { label: "Accounts", value: "None" },
      { label: "Network requests", value: "None" },
      { label: "Usage tracking", value: "None" },
      { label: "Keystrokes recorded", value: "None" },
    ],
  },
  install: {
    kicker: "Install",
    title: "Three steps.",
    steps: [
      {
        index: "01",
        title: "Open the download",
        body: "Click the download button and double-click the file. An install window opens.",
      },
      {
        index: "02",
        title: "Drag it into Applications",
        body: "Drag HTools into the Applications folder next to it, close that window, then open it from Launchpad.",
      },
      {
        index: "03",
        title: "Allow three permissions",
        body: "Follow the prompts on the Permissions page and you are ready to go.",
      },
    ],
    after:
      "Once installed, the HTools icon appears in the menu bar at the top right. Click it to set things up.",
    note:
      "The first time you open it, macOS may say it cannot verify the developer. That is because we have not paid for Apple's certificate — the file is fine. Right-click the icon → Open → Open again. You only do this once.",
    linkLabel: "Install and update notes",
  },
  wish: {
    kicker: "Feedback",
    title: "Missing something?",
    body:
      "Open an issue on GitHub and tell me what you need, or come build it with me. The app is young — your idea could ship in the next version.",
    links: [
      { href: LINKS.issues, label: "Open an issue" },
      { href: LINKS.contributing, label: "Contribute" },
    ],
  },
  footer: {
    tagline: "New windows at your size, and the built-in keyboard off when you mean it.",
    links: [
      { href: LINKS.repo, label: "GitHub repository" },
      { href: LINKS.releases, label: "Releases" },
      { href: LINKS.usage, label: "Usage guide" },
      { href: LINKS.changelog, label: "Changelog" },
      { href: LINKS.privacy, label: "Privacy" },
      { href: LINKS.license, label: "MIT license" },
    ],
    legal: "HTools 0.3.0 · Finder and macOS are Apple trademarks. This project is not affiliated with Apple.",
    backToTop: "Back to top",
  },
};

export const content: Record<Locale, Content> = { zh, en };

export const paths: Record<Locale, { home: string; other: string }> = {
  zh: { home: "/", other: "/en/" },
  en: { home: "/en/", other: "/" },
};
