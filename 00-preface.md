> xv6: a simple, Unix-like teaching operating system の非公式日本語訳。Copyright (c) 2006-2024 Russ Cox, Frans Kaashoek, and Robert Morris, Massachusetts Institute of Technology。ライセンスは [LICENSE](https://github.com/ibuki-aizawa/xv6-riscv-book-ja/blob/main/LICENSE) を参照。

[目次](README.md) | [次へ →](01-interfaces.md)

# まえがきと謝辞

本書は、オペレーティングシステムの授業向けに書かれた草稿である。xv6 という例題カーネルを読み解くことで、オペレーティングシステムの主要な概念を説明する。xv6 は Dennis Ritchie と Ken Thompson による Unix Version 6 (v6) [15] をモデルにしている。xv6 は v6 の構造とスタイルにおおむね倣っているが、マルチコアの RISC-V [13] 向けに ANSI C [4] で実装されている。

本書は xv6 のソースコードと併せて読むことを想定している。これは John Lions の『Commentary on UNIX 6th Edition』[9] に触発された読み方である。本文には https://github.com/mit-pdos/xv6-riscv のソースコードへのハイパーリンクが付いている。v6 と xv6 に関するオンライン資料（xv6 を使った演習課題もいくつか含む）への案内は https://pdos.csail.mit.edu/6.1810 を参照してほしい。

われわれは本書を MIT のオペレーティングシステムの授業 6.828 と 6.1810 で使用してきた。直接的・間接的に xv6 に貢献してくれた、これらの授業の教員、ティーチングアシスタント、学生の皆さんに感謝する。特に Adam Belay、Austin Clements、Nickolai Zeldovich に感謝したい。最後に、本文の誤りや改善案をメールで送ってくれた次の方々に感謝する: Abutalib Aghayev, Sebastian Boehm, brandb97, Anton Burtsev, Raphael Carvalho, Tej Chajed, Brendan Davidson, Rasit Eskicioglu, Color Fuzzy, Wojciech Gac, Giuseppe, Tao Guo, Haibo Hao, Naoki Hayama, Chris Henderson, Robert Hilderman, Eden Hochbaum, Wolfgang Keller, Paweł Kraszewski, Henry Laih, Jin Li, Austin Liew, lyazj@github.com, Pavan Maddamsetti, Jacek Masiulaniec, Michael McConville, m3hm00d, miguelgvieira, Mark Morrissey, Muhammed Mourad, Harry Pan, Harry Porter, Siyuan Qian, Zhefeng Qiao, Askar Safin, Salman Shah, Huang Sha, Vikram Shenoy, Adeodato Simó, Ruslan Savchenko, Pawel Szczurko, Warren Toomey, tyfkda, tzerbib, Vanush Vaswani, Xi Wang, Zou Chang Wei, Sam Whitlock, Qiongsi Wu, LucyShawYang, ykf1114@gmail.com, Meng Zhou。

誤りを見つけた場合や改善案がある場合は、Frans Kaashoek と Robert Morris (kaashoek,rtm@csail.mit.edu) までメールを送ってほしい。

---

[目次](README.md) | [次へ →](01-interfaces.md)
