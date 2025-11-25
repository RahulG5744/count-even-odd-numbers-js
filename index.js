// Program to count even and odd numbers in an array

function countEvenOdd(arr) {
    let even = 0;
    let odd = 0;

    for (let num of arr) {
        if (num % 2 === 0) {
            even++;
        } else {
            odd++;
        }
    }

    return { even, odd };
}

const numbers = [12, 5, 8, 21, 44, 19, 2];

const result = countEvenOdd(numbers);

console.log("Numbers:", numbers);
console.log("Even numbers:", result.even);
console.log("Odd numbers:", result.odd);
