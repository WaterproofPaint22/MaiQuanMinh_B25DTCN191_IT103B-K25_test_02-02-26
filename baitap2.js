const n = 50;
let totalFizz = 0;
for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(`FizzBuzz`);
    } else if (i % 3 === 0) {
        console.log(`Fizz`);
        totalFizz += i;
    } else if (i % 5 === 0) {
        console.log(`Buzz`);
    } else {
        console.log(i);
    }
}

console.log(`Tổng của tất cả các số đã in ra chữ "Fizz" là: ${totalFizz}`);