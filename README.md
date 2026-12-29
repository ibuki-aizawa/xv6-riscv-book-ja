# xv6: シンプルな Unix 風の教育用オペレーティングシステム

Russ Cox, Frans Kaashoek, Robert Morris

> 本書は "xv6: a simple, Unix-like teaching operating system"（https://xv6-guide.github.io/xv6-riscv-book/ ）の非公式日本語訳である。原著は下記のライセンスで配布されており、本訳もそれに従う。原文にあったソースコードへのハイパーリンクと索引は省略した。各章は個別のファイルに分けてある。
>
> ```
> The xv6 book sources are:
>
> Copyright (c) 2006-2024 Russ Cox, Frans Kaashoek, and Robert Morris,
>                         Massachusetts Institute of Technology
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of
> this source and associated documentation files (the "Book"), to deal in the Book
> without restriction, including without limitation the rights to use, copy,
> modify, merge, publish, distribute, sublicense, and/or sell copies of the Book,
> and to permit persons to whom the Book is furnished to do so, subject to the
> following conditions:
>
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Book.
>
> THE BOOK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
> INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
> PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
> COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
> IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
> CONNECTION WITH THE BOOK OR THE USE OR OTHER DEALINGS IN THE BOOK.
> ```

## 翻訳についての注意

- 本訳は原著者や MIT による公式の翻訳ではなく、原著者のレビューも受けていない。
- 翻訳には AI（Claude）を使っており、全文の見直しはまだ終わっていない。誤訳や不自然な表現が残っている可能性がある。正確な内容は原文を参照してほしい。
- 誤りに気づいた場合は Issue や Pull Request で知らせてもらえるとありがたい。
- 原著の内容は改訂されることがある。本訳は 2026 年 12 月時点の Web 版をもとにしている。

## 目次

- [まえがきと謝辞](00-preface.md)
- [第 1 章 オペレーティングシステムのインターフェース](01-interfaces.md)
  - 1.1 プロセスとメモリ
  - 1.2 I/O とファイルディスクリプタ
  - 1.3 パイプ
  - 1.4 ファイルシステム
  - 1.5 現実の世界
  - 1.6 演習問題
- [第 2 章 オペレーティングシステムの構成](02-organization.md)
  - 2.1 物理資源の抽象化
  - 2.2 ユーザーモード、スーパーバイザーモード、システムコール
  - 2.3 カーネルの構成
  - 2.4 コード: xv6 の構成
  - 2.5 プロセスの概要
  - 2.6 コード: xv6 の起動、最初のプロセスとシステムコール
  - 2.7 セキュリティモデル
  - 2.8 現実の世界
  - 2.9 演習問題
- [第 3 章 ページテーブル](03-page-tables.md)
  - 3.1 ページングハードウェア
  - 3.2 カーネルアドレス空間
  - 3.3 コード: アドレス空間の作成
  - 3.4 物理メモリの割り当て
  - 3.5 コード: 物理メモリアロケータ
  - 3.6 プロセスのアドレス空間
  - 3.7 コード: sbrk
  - 3.8 コード: exec
  - 3.9 現実の世界
  - 3.10 演習問題
- [第 4 章 トラップとシステムコール](04-traps.md)
  - 4.1 RISC-V のトラップ機構
  - 4.2 ユーザー空間からのトラップ
  - 4.3 コード: システムコールの呼び出し
  - 4.4 コード: システムコールの引数
  - 4.5 カーネル空間からのトラップ
  - 4.6 ページフォルト例外
  - 4.7 現実の世界
  - 4.8 演習問題
- [第 5 章 割り込みとデバイスドライバ](05-interrupts.md)
  - 5.1 コード: コンソール入力
  - 5.2 コード: コンソール出力
  - 5.3 ドライバにおける並行性
  - 5.4 タイマー割り込み
  - 5.5 現実の世界
  - 5.6 演習問題
- [第 6 章 ロック](06-locking.md)
  - 6.1 競合
  - 6.2 コード: ロック
  - 6.3 コード: ロックの使用
  - 6.4 デッドロックとロックの順序
  - 6.5 再入可能ロック
  - 6.6 ロックと割り込みハンドラ
  - 6.7 命令とメモリの順序
  - 6.8 スリープロック
  - 6.9 現実の世界
  - 6.10 演習問題
- [第 7 章 スケジューリング](07-scheduling.md)
  - 7.1 多重化
  - 7.2 コード: コンテキストスイッチ
  - 7.3 コード: スケジューリング
  - 7.4 コード: mycpu と myproc
  - 7.5 sleep と wakeup
  - 7.6 コード: sleep と wakeup
  - 7.7 コード: パイプ
  - 7.8 コード: wait、exit、kill
  - 7.9 プロセスのロック
  - 7.10 現実の世界
  - 7.11 演習問題
- [第 8 章 ファイルシステム](08-file-system.md)
  - 8.1 概要
  - 8.2 バッファキャッシュ層
  - 8.3 コード: バッファキャッシュ
  - 8.4 ロギング層
  - 8.5 ログの設計
  - 8.6 コード: ロギング
  - 8.7 コード: ブロックアロケータ
  - 8.8 inode 層
  - 8.9 コード: inode
  - 8.10 コード: inode の内容
  - 8.11 コード: ディレクトリ層
  - 8.12 コード: パス名
  - 8.13 ファイルディスクリプタ層
  - 8.14 コード: システムコール
  - 8.15 現実の世界
  - 8.16 演習問題
- [第 9 章 並行性再訪](09-concurrency.md)
  - 9.1 ロックのパターン
  - 9.2 ロックに似たパターン
  - 9.3 ロックをまったく使わない場合
  - 9.4 並列性
  - 9.5 演習問題
- [第 10 章 まとめ](10-summary.md)
- [参考文献](11-bibliography.md)
