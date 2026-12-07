# CalcPro Studio — Precision Calculator Suite

একটি আধুনিক, অফলাইন-রেডি, জিরো-ডিপেন্ডেন্সি প্রফেশনাল ক্যালকুলেটর ওয়েব অ্যাপ (`index.html`)। কোনো ইনস্টলেশন বা ইন্টারনেট ছাড়াই যেকোনো ব্রাউজারে (ডেস্কটপ ও মোবাইল) সরাসরি চলে।

A precision-crafted, standalone professional calculator suite built in a single self-contained HTML file with zero external dependencies and zero `eval()`.

---

## প্রধান ফিচারসমূহ (Key Features)

1. **Standard Mode (সাধারণ মোড)**
   - স্মার্ট শতাংশ হিসাব (`200 + 10% = 220`, `200 × 15% = 30`), `¹/ₓ`, `x²`, স্মার্ট `√x` (আগে বা পরে সংখ্যা লিখলেও কাজ করে), `±`, `CE`, `AC`, `⌫`
   - লাইভ প্রিভিউ রেজাল্ট (টাইপ করার সাথে সাথেই নিচে সম্ভাব্য উত্তর দেখায়)
   - IEEE-754 ফ্লোটিং-পয়েন্ট ত্রুটি মুক্ত (`0.1 + 0.2 = 0.3`)
2. **Scientific Mode (সায়েন্টিফিক মোড)**
   - নিজস্ব **Recursive-Descent Expression Parser** (কোনো `eval()` নেই)
   - সঠিক অপারেটর প্রিসিডেন্স ও Implicit Multiplication (`2π`, `3(4+5)`, `2sin(30)`, `Ans`)
   - ত্রিকোণমিতি ও হাইপারবলিক (`sin`, `cos`, `tan`, `2nd` শিফটে `sin⁻¹`, `cos⁻¹`, `tan⁻¹`, `hyp`)
   - **DEG / RAD / GRAD** অ্যাঙ্গেল মোড ও নির্ভুল পোল/জিরো হ্যান্ডলিং (`sin(180°) = 0`, `tan(90°) = Undefined`)
   - `log`, `ln`, `log₂`, `10ˣ`, `2ˣ`, `eˣ`, `xʸ`, `x³`, `∛x`, `n!` (0!–170!), `|x|`, `mod`, `EE`, `rand`
   - নাম্বার ফরম্যাট: **AUTO / FIX 2 / FIX 4 / SCI**
3. **Programmer Mode (64-bit প্রোগ্রামার মোড)**
   - JavaScript `BigInt` ভিত্তিক নির্ভুল **Two's Complement** হিসাব (`QWORD 64-bit`, `DWORD 32-bit`, `WORD 16-bit`, `BYTE 8-bit`)
   - একসাথে লাইভ **HEX, DEC, OCT, BIN** ডিসপ্লে
   - বিটওয়াইজ অপারেশন: `AND`, `OR`, `XOR`, `NAND`, `NOT`, `<<`, `>>`, `RoL`, `RoR`, `MOD`, `±`
   - ক্লিকেবল **Bit Toggler** প্যানেল (প্রতিটি বিট ক্লিক করে `0/1` ফ্লিপ করা যায়)
4. **Unit & Finance Converter (ইউনিট ও আর্থিক কনভার্টার)**
   - ৮টি ইউনিট ক্যাটাগরি: দৈর্ঘ্য, ভর/ওজন (**ভরি/Bhori** সহ), তাপমাত্রা, ক্ষেত্রফল (**শতক/Decimal ও কাঠা/Katha** সহ), আয়তন, ডেটা, গতি, সময়
   - **Loan / EMI ক্যালকুলেটর** (লাইভ SVG ডোনাট চার্ট সহ, `৳ / $ / € / £ / ₹` কারেন্সি)
   - **VAT ও Discount ক্যালকুলেটর** (Exclusive ও Inclusive উভয় মোড)
   - এক ক্লিকে ফলাফল সরাসরি ক্যালকুলেটরে পাঠানোর সুবিধা
5. **History, Memory & Extra Polish**
   - স্থায়ী **History** (`localStorage`), সার্চ/ফিল্টার, **Pin (★)**, ইনলাইন নোট, **CSV ও TXT এক্সপোর্ট**
   - মাল্টি-স্লট **Memory Manager** (`MC`, `MR`, `M+`, `M−`, `MS`)
   - **Dark / Light** থিম টগল
   - **English / বাংলা** ভাষা ও **`0-9` / `০-৯`** ডিজিট টগল
   - ঐচ্ছিক ট্যাকটাইল ক্লিক সাউন্ড (Web Audio API — কোনো অডিও ফাইল ছাড়াই)
   - সম্পূর্ণ কীবোর্ড সাপোর্ট (`?` চেপে সব শর্টকাট দেখুন)

---

## কীভাবে ব্যবহার করবেন (How to Run)

### ১) সরাসরি নিজের কম্পিউটার বা ফোনে
1. `index.html` ফাইলটি Google Drive থেকে ডাউনলোড করুন।
2. ফাইলটির ওপর ডাবল-ক্লিক করলেই Chrome, Edge, Firefox বা Safari ব্রাউজারে অ্যাপটি চালু হয়ে যাবে।

### ২) GitHub Pages-এ লাইভ হোস্ট
এই রিপোজিটরিতে GitHub Actions workflow সেট করা আছে। `arena/b0c7efd6-earning` branch-এ push হলে সাইটটি স্বয়ংক্রিয়ভাবে GitHub Pages-এ deploy হবে। প্রথম deploy-এর পর **Settings → Pages**-এ প্রকাশিত URL দেখা যাবে।

---

## কীবোর্ড শর্টকাট (Keyboard Shortcuts)

| কী (Key) | কাজ (Action) |
| --- | --- |
| `0`–`9`, `.` | সংখ্যা ও দশমিক |
| `+`, `-`, `*`, `/` | যোগ, বিয়োগ, গুণ, ভাগ |
| `^`, `!`, `%` | পাওয়ার, ফ্যাক্টোরিয়াল, শতাংশ |
| `(`, `)` | বন্ধনী |
| `Enter` / `=` | ফলাফল হিসাব করুন |
| `Backspace` | শেষ অক্ষর মুছুন |
| `Esc` / `Delete` | সব মুছুন (AC) |
| `Ctrl+C` | ফলাফল কপি |
| `Ctrl+Z` | আনডু (Undo) |
| `H` | ইতিহাস প্যানেল দেখান/লুকান |
| `Alt+1` – `Alt+4` | মোড পরিবর্তন |
| `?` | শর্টকাট তালিকা |

---

## অটোমেটেড টেস্ট চালানো (Running Unit Tests)

Node.js (v18+) ইনস্টল থাকলে নিচের কমান্ড চালিয়ে পুরো ম্যাথ ও প্রোগ্রামার ইঞ্জিন টেস্ট করতে পারবেন:

```bash
node tests.js
```

## License

MIT License — বিস্তারিত `LICENSE` ফাইলে দেখুন।
