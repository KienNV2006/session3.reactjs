// Khai báo biến 'username' với kiểu dữ liệu là string
let username: string = 'Alice';

// Gán lại giá trị kiểu number → TypeScript sẽ báo lỗi vì không đúng kiểu
username = 123;

// Lỗi: Type 'number' is not assignable to type 'string'
// Khai báo biến 'username' có thể nhận giá trị kiểu string hoặc number
let username: string | number = 'Alice';

// Gán giá trị kiểu number – hợp lệ
username = 123;
console.log(username); // Kết quả: 123

// Gán lại giá trị kiểu string – cũng hợp lệ
username = 'Bob';
console.log(username); // Kết quả: Bob
