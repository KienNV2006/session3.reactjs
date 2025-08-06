function toNumber(value: number | string): number | null {
    const num = typeof value === 'string' ? Number(value) : value;
    return isNaN(num) ? null : num;
}

function add(a: number | string, b: number | string): number | string {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === null || num2 === null) {
        return 'Tham số không hợp lệ!';
    }
    return num1 + num2;
}

function subtract(a: number | string, b: number | string): number | string {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === null || num2 === null) {
        return 'Tham số không hợp lệ!';
    }
    return num1 - num2;
}

function multiply(a: number | string, b: number | string): number | string {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === null || num2 === null) {
        return 'Tham số không hợp lệ!';
    }
    return num1 * num2;
}

function divide(a: number | string, b: number | string): number | string {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === null || num2 === null || num2 === 0) {
        return 'Tham số không hợp lệ hoặc chia cho 0!';
    }
    return num1 / num2;
}

console.log('Add:', add('10', 5));
console.log('Subtract:', subtract(20, '7'));
console.log('Multiply:', multiply('3', '4'));
console.log('Divide:', divide(10, '2'));
console.log('Invalid:', add('abc', 5));
