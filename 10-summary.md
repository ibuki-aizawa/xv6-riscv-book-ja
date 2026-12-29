> xv6: a simple, Unix-like teaching operating system の非公式日本語訳。Copyright (c) 2006-2024 Russ Cox, Frans Kaashoek, and Robert Morris, Massachusetts Institute of Technology。ライセンスは [LICENSE](https://github.com/ibuki-aizawa/xv6-riscv-book-ja/blob/main/LICENSE) を参照。

[← 前へ](09-concurrency.md) | [目次](README.md) | [次へ →](11-bibliography.md)

# 第 10 章 まとめ

本書では、xv6 という一つのオペレーティングシステムを一行ずつ読み解くことで、オペレーティングシステムの主要な考え方を紹介した。コードの中には主要な考え方の本質を体現している行（たとえばコンテキストスイッチ、ユーザー/カーネル境界、ロックなど）があり、そうした行は一行一行が重要である。一方で、特定のオペレーティングシステムの考え方をどう実装するかの一例を示しているだけで、別のやり方でも容易に実現できる行もある（たとえば、より良いスケジューリングアルゴリズム、ファイルを表現するためのより良いディスク上のデータ構造、並行トランザクションを可能にするより良いロギングなど）。すべての考え方は、Unix インターフェースという、非常に成功した特定のシステムコールインターフェースの文脈で説明したが、それらの考え方は他のオペレーティングシステムの設計にも通用する。

---

[← 前へ](09-concurrency.md) | [目次](README.md) | [次へ →](11-bibliography.md)
