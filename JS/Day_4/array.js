//Task 1
console.log("Task 1");

let arr1 = [10, 20, 30];

for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
}


// Task 2
console.log("Task 2");

let arr2 = [5, 10, 15];

let sum = 0;

for (let i = 0; i < arr2.length; i++) {
    sum = sum + arr2[i];
}

console.log(sum);


// Task 3
console.log("Task 3");

let arr3 = [1, 2, 3, 4, 5, 6];

for (let i = 0; i < arr3.length; i++) {
    if (arr3[i] % 2 === 0) {
        console.log(arr3[i]);
    }
}


// Task 4
console.log("Task 4");

let arr4 = [5, 12, 8, 20, 10];

let count = 0;

for (let i = 0; i < arr4.length; i++) {
    if (arr4[i] > 10) {
        count++;
    }
}

console.log(count);


// Task 5
console.log("Task 5");

let arr5 = [2, 4, 6];

let double = [];

for (let i = 0; i < arr5.length; i++) {
    double[i] = arr5[i] * 2;
}

console.log(double);
