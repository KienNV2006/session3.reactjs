let num1: number = 20;
let num2: number = 5;
let num3: number;

let num4: string = "10";
let num5: boolean = true;

num3 = num1 + num2;
console.log("Cộng:", num3);

num3 = num1 - num2;
console.log("Trừ:", num3);

num3 = num1 * num2;
console.log("Nhân:", num3);

num3 = num1 / num2;
console.log("Chia:", num3);

let result = num4 + num5;
console.log("num4 + num5:", result);

// Giải thích:
// Khi cộng một chuỗi (num4) với một giá trị boolean (num5),
// JavaScript/TypeScript sẽ tự động ép kiểu boolean thành chuỗi "true" hoặc "false",
// sau đó thực hiện nối chuỗi.
// Vì num4 = "10", num5 = true → "10" + "true" → kết quả là "10true"
