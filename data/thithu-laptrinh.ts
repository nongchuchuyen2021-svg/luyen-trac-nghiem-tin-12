import type { Question } from "@/lib/types";

// Ngân hàng 24 câu đọc hiểu chương trình Python / C++ (kiến thức lập trình lớp 10)
// Soạn theo đúng phong cách Câu 8 & Câu 9 trong đề thi chính thức tốt nghiệp THPT
// môn Tin học (QĐ 764/QĐ-BGDĐT): mỗi câu hiển thị song song đoạn mã Python và C++
// để thí sinh quen ngôn ngữ nào đều đọc hiểu được.

export const LAP_TRINH_MCQ: Question[] = [
  {
    id: "lt-01",
    q: "Cho đoạn chương trình sau (chọn đọc bằng Python hoặc C++). Số lần lặp của câu lệnh while là bao nhiêu?",
    code: `# Python                  | // C++
n, i, S = 11, 3, 0        | int n = 11, i = 3, S = 0;
while i < n:              | while (i < n) {
    S = S + i             |     S = S + i;
    i = i + 3             |     i = i + 3;
print(S)                  | } cout << S;`,
    options: ["2", "3", "4", "5"],
    answer: 1,
    explain:
      "Giá trị `i` lần lượt là `3` (< 11, lần 1) → `6` (< 11, lần 2) → `9` (< 11, lần 3) → `12` (không nhỏ hơn 11, dừng). Vậy vòng lặp `while` thực hiện **3 lần**.",
  },
  {
    id: "lt-02",
    q: "Cho đoạn chương trình sau. Sau khi thực hiện xong, giá trị hiển thị trên màn hình là bao nhiêu?",
    code: `# Python                  | // C++
S = 0                     | int S = 0;
for i in range(1, 8, 2):  | for (int i = 1; i < 8; i += 2)
    S = S + i             |     S = S + i;
print(S)                  | cout << S;`,
    options: ["9", "12", "16", "25"],
    answer: 2,
    explain:
      "`i` nhận các giá trị lẻ nhỏ hơn 8: `1, 3, 5, 7`. Tổng `S = 1 + 3 + 5 + 7 = 16`.",
  },
  {
    id: "lt-03",
    q: "Sau khi thực hiện đoạn chương trình sau, kí tự nào được hiển thị trên màn hình?",
    code: `# Python                      | // C++
s = "TIN_HOC_THPT"            | char s[] = "TIN_HOC_THPT";
x = 6                         | int x = 6;
for i in range(4, 7):         | for (int i = 4; i < 7; i++) {
    if i % 2 == 0: x = x + 2  |     if (i % 2 == 0) x = x + 2;
    else: x = x // 2          |     else x = x / 2;
print(s[x])                   | } cout << s[x];`,
    options: ["H", "O", "C", "_"],
    answer: 2,
    explain:
      "Vòng lặp chạy với `i = 4, 5, 6`: `i=4` (chẵn) → `x = 8`; `i=5` (lẻ) → `x = 8 // 2 = 4`; `i=6` (chẵn) → `x = 6`. Trong `s = \"TIN_HOC_THPT\"` (chỉ số từ 0), `s[6] = 'C'`.",
  },
  {
    id: "lt-04",
    q: "Giá trị của biến `dem` được in ra sau khi thực hiện đoạn chương trình dưới đây là bao nhiêu?",
    code: `# Python                      | // C++
dem = 0                       | int dem = 0;
for i in range(1, 16):        | for (int i = 1; i < 16; i++)
    if i % 3 == 0 and i % 2 != 0: | if (i % 3 == 0 && i % 2 != 0)
        dem = dem + 1         |         dem++;
print(dem)                    | cout << dem;`,
    options: ["2", "3", "4", "5"],
    answer: 1,
    explain:
      "Các số nguyên từ 1 đến 15 vừa chia hết cho 3 vừa là số lẻ gồm: `3, 9, 15`. Vậy `dem = 3`.",
  },
  {
    id: "lt-05",
    q: "Đoạn chương trình sau in ra giá trị nào?",
    code: `# Python                  | // C++
a, b = 17, 5              | int a = 17, b = 5;
c = a // b                | int c = a / b;
d = a % b                 | int d = a % b;
print(c * 10 + d)         | cout << c * 10 + d;`,
    options: ["32", "34", "23", "52"],
    answer: 0,
    explain:
      "Phép chia nguyên `c = 17 // 5 = 3`, phép chia lấy dư `d = 17 % 5 = 2`. Do đó `c * 10 + d = 3 * 10 + 2 = 32`.",
  },
  {
    id: "lt-06",
    q: "Cho đoạn chương trình sau. Số lần lặp của vòng lặp `while` là bao nhiêu?",
    code: `# Python                  | // C++
x = 40                    | int x = 40;
while x > 5:              | while (x > 5) {
    x = x // 2            |     x = x / 2;
print(x)                  | } cout << x;`,
    options: ["2", "3", "4", "5"],
    answer: 1,
    explain:
      "`x = 40` (>5, lần 1) → `20` (>5, lần 2) → `10` (>5, lần 3) → `5` (không lớn hơn 5, dừng). Vậy vòng lặp chạy **3 lần**.",
  },
  {
    id: "lt-07",
    q: "Kết quả hiển thị trên màn hình của đoạn chương trình sau là gì?",
    code: `# Python                      | // C++
A = [4, 7, 2, 9, 5]           | int A[] = {4, 7, 2, 9, 5};
m = A[0]                      | int m = A[0];
for i in range(1, 5):         | for (int i = 1; i < 5; i++)
    if A[i] > m: m = A[i]     |     if (A[i] > m) m = A[i];
print(m)                      | cout << m;`,
    options: ["4", "5", "7", "9"],
    answer: 3,
    explain:
      "Đoạn chương trình tìm giá trị lớn nhất trong mảng `A = [4, 7, 2, 9, 5]`. Giá trị lớn nhất là **9**.",
  },
  {
    id: "lt-08",
    q: "Sau khi chạy đoạn chương trình dưới đây, giá trị của `S` được in ra là bao nhiêu?",
    code: `# Python                      | // C++
A = [3, 6, 1, 8, 4]           | int A[] = {3, 6, 1, 8, 4};
S = 0                         | int S = 0;
for i in range(5):            | for (int i = 0; i < 5; i++)
    if A[i] % 2 == 0: S += A[i] |   if (A[i] % 2 == 0) S += A[i];
print(S)                      | cout << S;`,
    options: ["14", "18", "22", "12"],
    answer: 1,
    explain:
      "Các phần tử chẵn trong mảng là `6, 8, 4`. Tổng `S = 6 + 8 + 4 = 18`.",
  },
  {
    id: "lt-09",
    q: "Sau khi thực hiện đoạn chương trình sau, kí tự nào được in ra?",
    code: `# Python                      | // C++
s = "DU_LIEU_SO"              | char s[] = "DU_LIEU_SO";
k = 1                         | int k = 1;
for i in range(1, 4):         | for (int i = 1; i < 4; i++)
    k = k + i                 |     k = k + i;
print(s[k])                   | cout << s[k];`,
    options: ["E", "U", "_", "S"],
    answer: 2,
    explain:
      "`k = 1 + 1 + 2 + 3 = 7`. Trong `s = \"DU_LIEU_SO\"`: `0:D, 1:U, 2:_, 3:L, 4:I, 5:E, 6:U, 7:_`. Vậy `s[7]` là kí tự **`_`**.",
  },
  {
    id: "lt-10",
    q: "Kết quả in ra của đoạn chương trình có hàm `F` dưới đây là bao nhiêu?",
    code: `# Python                      | // C++
def F(x):                     | int F(int x) {
    if x % 2 == 0: return x+3 |     if (x % 2 == 0) return x+3;
    return x * 2              |     return x * 2;
print(F(4) + F(5))            | } // main: cout << F(4) + F(5);`,
    options: ["15", "17", "18", "20"],
    answer: 1,
    explain:
      "`F(4)`: 4 chẵn nên trả về `4 + 3 = 7`. `F(5)`: 5 lẻ nên trả về `5 * 2 = 10`. Tổng `F(4) + F(5) = 7 + 10 = 17`.",
  },
  {
    id: "lt-11",
    q: "Đoạn chương trình sau thực hiện tính tổng các chữ số của `n`. Giá trị in ra là bao nhiêu?",
    code: `# Python                  | // C++
n, S = 2026, 0            | int n = 2026, S = 0;
while n > 0:              | while (n > 0) {
    S = S + n % 10        |     S = S + n % 10;
    n = n // 10           |     n = n / 10;
print(S)                  | } cout << S;`,
    options: ["8", "10", "12", "4"],
    answer: 1,
    explain:
      "Các chữ số của `2026` là `6, 2, 0, 2`. Tổng `S = 6 + 2 + 0 + 2 = 10`.",
  },
  {
    id: "lt-12",
    q: "Giá trị của `x` được in ra sau khi chạy đoạn chương trình sau là bao nhiêu?",
    code: `# Python                      | // C++
x = 2                         | int x = 2;
for i in range(1, 5):         | for (int i = 1; i < 5; i++) {
    if i == 3: continue       |     if (i == 3) continue;
    x = x + i                 |     x = x + i;
print(x)                      | } cout << x;`,
    options: ["9", "10", "12", "8"],
    answer: 0,
    explain:
      "Vòng lặp chạy `i = 1, 2, 3, 4`. Khi `i = 3`, lệnh `continue` bỏ qua bước cộng. Vậy `x = 2 + 1 + 2 + 4 = 9`.",
  },
  {
    id: "lt-13",
    q: "Giá trị của `S` được in ra khi có câu lệnh `break` trong đoạn mã sau là bao nhiêu?",
    code: `# Python                      | // C++
S = 0                         | int S = 0;
for i in range(1, 10):        | for (int i = 1; i < 10; i++) {
    S = S + i                 |     S = S + i;
    if S >= 10: break         |     if (S >= 10) break;
print(S)                      | } cout << S;`,
    options: ["6", "10", "15", "45"],
    answer: 1,
    explain:
      "`i=1` → `S=1`; `i=2` → `S=3`; `i=3` → `S=6`; `i=4` → `S=10` (thoả mãn `S >= 10`, thoát vòng lặp ngay). Kết quả là **10**.",
  },
  {
    id: "lt-14",
    q: "Cho đoạn chương trình xử lí xâu kí tự sau. Giá trị `dem` in ra là bao nhiêu?",
    code: `# Python                      | // C++
s = "AN_NINH_MANG"            | string s = "AN_NINH_MANG";
dem = 0                       | int dem = 0;
for ch in s:                  | for (char ch : s)
    if ch == 'N': dem += 1    |     if (ch == 'N') dem++;
print(dem)                    | cout << dem;`,
    options: ["2", "3", "4", "5"],
    answer: 2,
    explain:
      "Đếm số chữ `'N'` trong `\"AN_NINH_MANG\"`: A**N**\_**N**I**N**H\_MA**N**G → có đúng **4** chữ `'N'`.",
  },
  {
    id: "lt-15",
    q: "Sau khi thực hiện đoạn chương trình có hai vòng lặp lồng nhau sau, giá trị `k` là bao nhiêu?",
    code: `# Python                      | // C++
k = 0                         | int k = 0;
for i in range(3):            | for (int i = 0; i < 3; i++)
    for j in range(4):        |     for (int j = 0; j < 4; j++)
        k = k + 1             |         k++;
print(k)                      | cout << k;`,
    options: ["7", "9", "12", "16"],
    answer: 2,
    explain:
      "Vòng ngoài lặp 3 lần (`0, 1, 2`), mỗi lần vòng trong lặp 4 lần (`0, 1, 2, 3`). Tổng số lần tăng `k` là `3 × 4 = 12`.",
  },
  {
    id: "lt-16",
    q: "Đoạn chương trình sau in ra giá trị nào của `a` và `b` (tính `a - b`)?",
    code: `# Python                  | // C++
a, b = 12, 8              | int a = 12, b = 8;
if a > b:                 | if (a > b) {
    a = a - b             |     a = a - b;
    b = b + 2             |     b = b + 2;
print(b - a)              | } cout << b - a;`,
    options: ["2", "4", "6", "8"],
    answer: 2,
    explain:
      "Vì `12 > 8` đúng nên `a = 12 - 8 = 4` và `b = 8 + 2 = 10`. Do đó `b - a = 10 - 4 = 6`.",
  },
  {
    id: "lt-17",
    q: "Số lần lặp của vòng lặp `while` trong đoạn chương trình sau là bao nhiêu?",
    code: `# Python                  | // C++
i, n = 10, 10             | int i = 10, n = 10;
while i < n:              | while (i < n) {
    i = i + 1             |     i = i + 1;
print(i)                  | } cout << i;`,
    options: ["0", "1", "10", "Vô hạn"],
    answer: 0,
    explain:
      "Ngay từ đầu `i = 10` không nhỏ hơn `n = 10`, điều kiện `i < n` sai ngay lập tức nên vòng lặp `while` thực hiện **0 lần**.",
  },
  {
    id: "lt-18",
    q: "Kết quả in ra của đoạn chương trình tính luỹ thừa sau là bao nhiêu?",
    code: `# Python                  | // C++
p = 1                     | int p = 1;
for i in range(4):        | for (int i = 0; i < 4; i++)
    p = p * 2             |     p = p * 2;
print(p)                  | cout << p;`,
    options: ["8", "12", "16", "32"],
    answer: 2,
    explain:
      "Vòng lặp chạy 4 lần, mỗi lần nhân đôi `p`: `1 → 2 → 4 → 8 → 16` ($2^4 = 16$).",
  },
  {
    id: "lt-19",
    q: "Sau khi chạy đoạn chương trình sau, kí tự nào được in ra trên màn hình?",
    code: `# Python                      | // C++
s = "MANG_MAY_TINH"           | char s[] = "MANG_MAY_TINH";
x = 2                         | int x = 2;
for i in range(3, 6):         | for (int i = 3; i < 6; i++) {
    if i % 2 == 1: x = x * 2  |     if (i % 2 == 1) x = x * 2;
    else: x = x + 1           |     else x = x + 1;
print(s[x])                   | } cout << s[x];`,
    options: ["T", "I", "N", "H"],
    answer: 1,
    explain:
      "`i=3` (lẻ) → `x = 2 * 2 = 4`; `i=4` (chẵn) → `x = 4 + 1 = 5`; `i=5` (lẻ) → `x = 5 * 2 = 10`. Trong `s = \"MANG_MAY_TINH\"` (chỉ số từ 0), `s[10] = 'I'`.",
  },
  {
    id: "lt-20",
    q: "Cho mảng `A` và đoạn mã sau. Giá trị được hiển thị trên màn hình là bao nhiêu?",
    code: `# Python                      | // C++
A = [5, 2, 8, 3, 6]           | int A[] = {5, 2, 8, 3, 6};
k = 0                         | int k = 0;
for i in range(5):            | for (int i = 0; i < 5; i++)
    if A[i] >= 5: k = k + 1   |     if (A[i] >= 5) k++;
print(k)                      | cout << k;`,
    options: ["2", "3", "4", "5"],
    answer: 1,
    explain:
      "Các phần tử có giá trị `>= 5` trong mảng là `5, 8, 6`. Vậy `k = 3`.",
  },
  {
    id: "lt-21",
    q: "Kết quả của lời gọi hàm `G(3, 4)` trong đoạn chương trình sau là bao nhiêu?",
    code: `# Python                      | // C++
def G(a, b):                  | int G(int a, int b) {
    S = 0                     |     int S = 0;
    for i in range(a, b + 1): |     for (int i = a; i <= b; i++)
        S = S + i * i         |         S += i * i;
    return S                  |     return S;
print(G(3, 4))                | } // main: cout << G(3, 4);`,
    options: ["7", "12", "25", "49"],
    answer: 2,
    explain:
      "`i` chạy từ `3` đến `4`: `S = 3^2 + 4^2 = 9 + 16 = 25`.",
  },
  {
    id: "lt-22",
    q: "Giá trị cuối cùng của biến `a` sau khi chạy thuật toán tìm ƯCLN sau là bao nhiêu?",
    code: `# Python                  | // C++
a, b = 18, 12             | int a = 18, b = 12;
while a != b:             | while (a != b) {
    if a > b: a = a - b   |     if (a > b) a = a - b;
    else: b = b - a       |     else b = b - a;
print(a)                  | } cout << a;`,
    options: ["2", "3", "6", "12"],
    answer: 2,
    explain:
      "Bước 1: `18 > 12` → `a = 6, b = 12`. Bước 2: `6 < 12` → `a = 6, b = 6`. Dừng vì `a == b`, in ra **6** (ƯCLN của 18 và 12).",
  },
  {
    id: "lt-23",
    q: "Cho đoạn chương trình sau. Số lần câu lệnh `S = S + 1` được thực hiện là bao nhiêu?",
    code: `# Python                      | // C++
S = 0                         | int S = 0;
for i in range(1, 5):         | for (int i = 1; i <= 4; i++)
    for j in range(1, i + 1): |     for (int j = 1; j <= i; j++)
        S = S + 1             |         S = S + 1;
print(S)                      | cout << S;`,
    options: ["6", "8", "10", "16"],
    answer: 2,
    explain:
      "Với `i = 1, 2, 3, 4`, vòng trong lặp tương ứng `1, 2, 3, 4` lần. Tổng `S = 1 + 2 + 3 + 4 = 10`.",
  },
  {
    id: "lt-24",
    q: "Sau khi chạy đoạn chương trình sau, giá trị `A[2]` là bao nhiêu?",
    code: `# Python                      | // C++
A = [1, 2, 3, 4]              | int A[] = {1, 2, 3, 4};
for i in range(1, 4):         | for (int i = 1; i < 4; i++)
    A[i] = A[i] + A[i - 1]    |     A[i] = A[i] + A[i - 1];
print(A[2])                   | cout << A[2];`,
    options: ["3", "5", "6", "10"],
    answer: 2,
    explain:
      "`i=1`: `A[1] = 2 + 1 = 3`; `i=2`: `A[2] = 3 + 3 = 6`; `i=3`: `A[3] = 4 + 6 = 10`. Vậy `A[2] = 6`.",
  },
];
