# Test Results — 7 Des 2026 (lokal, Node, tanpa dependensi)

Entry: 188 karakter (code-point), 189 byte UTF-8 termasuk newline,
tepat 1 baris. Angka: $100 total, rincian $70 + $30 = 100.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/l100-a node main.ts
# wrote /tmp/l100-a/entry.txt (188 characters)
MAKEFUN_OUTPUT_DIR=/tmp/l100-b node main.ts
# wrote /tmp/l100-b/entry.txt (188 characters)
cmp /tmp/l100-a/entry.txt /tmp/l100-b/entry.txt   # OK — deterministik
cmp /tmp/l100-a/entry.txt entry.txt               # OK — identik entry.txt
wc -c .makefun/owner.json                          # 58
```

- 2 run nyata: exit 0, output identik byte-per-byte (`cmp` bersih).
- Output run identik dengan `entry.txt` yang dikomit (`cmp` bersih).
- Validasi di `main.ts` lolos: 1–280 karakter, satu baris, tanpa spasi
  ganda, tanpa klise veto, rincian $70 + $30 berjumlah tepat 100,
  read-back cocok.
- `.makefun/owner.json` tepat 58 byte.
