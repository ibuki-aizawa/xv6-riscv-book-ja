import { defineConfig } from 'vitepress'

const chapters = [
  ['まえがきと謝辞', '/00-preface'],
  ['第 1 章 オペレーティングシステムのインターフェース', '/01-interfaces'],
  ['第 2 章 オペレーティングシステムの構成', '/02-organization'],
  ['第 3 章 ページテーブル', '/03-page-tables'],
  ['第 4 章 トラップとシステムコール', '/04-traps'],
  ['第 5 章 割り込みとデバイスドライバ', '/05-interrupts'],
  ['第 6 章 ロック', '/06-locking'],
  ['第 7 章 スケジューリング', '/07-scheduling'],
  ['第 8 章 ファイルシステム', '/08-file-system'],
  ['第 9 章 並行性再訪', '/09-concurrency'],
  ['第 10 章 まとめ', '/10-summary'],
  ['参考文献', '/11-bibliography'],
]

export default defineConfig({
  lang: 'ja',
  title: 'xv6 日本語訳',
  description: 'xv6: a simple, Unix-like teaching operating system の非公式日本語訳',
  base: '/xv6-riscv-book-ja/',
  cleanUrls: true,
  lastUpdated: true,

  // README.md をトップページとして使う
  rewrites: { 'README.md': 'index.md' },
  srcExclude: ['node_modules/**'],

  markdown: {
    lineNumbers: false,
  },

  themeConfig: {
    nav: [
      { text: '目次', link: '/' },
      { text: '原文 (英語)', link: 'https://xv6-guide.github.io/xv6-riscv-book/' },
    ],

    sidebar: [
      {
        text: '目次',
        items: chapters.map(([text, link]) => ({ text, link })),
      },
    ],

    outline: { level: [2, 3], label: 'このページの内容' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ibuki-aizawa/xv6-riscv-book-ja' },
    ],

    editLink: {
      pattern: 'https://github.com/ibuki-aizawa/xv6-riscv-book-ja/edit/main/:path',
      text: 'GitHub でこのページを編集',
    },

    footer: {
      message: '原著: Russ Cox, Frans Kaashoek, Robert Morris (MIT)。MIT 形式のライセンスで配布。',
      copyright: 'Copyright (c) 2006-2024 Russ Cox, Frans Kaashoek, and Robert Morris, Massachusetts Institute of Technology',
    },

    docFooter: { prev: '前のページ', next: '次のページ' },
    lastUpdated: { text: '最終更新' },
    returnToTopLabel: 'トップへ戻る',
    sidebarMenuLabel: 'メニュー',
    darkModeSwitchLabel: 'テーマ',
    lightModeSwitchTitle: 'ライトモードに切り替え',
    darkModeSwitchTitle: 'ダークモードに切り替え',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '検索', buttonAriaLabel: '検索' },
          modal: {
            noResultsText: '見つかりませんでした',
            resetButtonTitle: 'リセット',
            footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' },
          },
        },
      },
    },
  },
})
