
// console.log("task 1");
// const arr1 = [10, 20, 30];
// for (let i = 0; i < arr1.length; i++ ){
//     console.log(arr1[i]);
    
// }

// console.log("task 2");
// const arr2 = [5,10,5];
// let sum = 0;
// for (let i = 0; i<arr2.length;i++){
//     sum = sum + arr2[i]
// }
// console.log(sum);

// //task 3
// console.log("Task 3");
// const arr3 = [1,2,3,4,5,6,7,8,9,10]
// for ( let i = 0; i<=arr3.length; i++){
//     if(arr3[i]%2==0){
//         console.log(arr3[i]);
        
//     }
// }

// //task 4
// console.log("task 4");
// const arr4 = [5,12,8,20,10,29,30]
// let count = 0;
// for (let i = 0; i<arr4.length;i++){
//     if(arr4[i]>10){
//         count++;
//     }
// }
// console.log(count);

// //task 5
// console.log("task 5");
// const arr5 = [2,4,5]
// let double = []
// for (let i = 0; i<arr5.length;i++){
//     double[i] = arr5[i]*2
// }
// console.log(double);

// //task 7
// console.log("Task 7");
// const arr7 = [1,2,3,4,5,6,7,8,9,10]
// for ( let i = 0; i<arr3.length; i++){
//     if(arr3[i]%2!==0){
//         console.log(arr7[i]);
        
//     }
// }

// //task 8
// console.log("task 8");
// let arr8 = [10,20,30,40]
// let copy = []
// for (let i=0;i<arr8.length;i++){
//     copy[arr8.length-1-i]=arr8[i]

// }
// console.log(copy);


const add = () => {
    let a = 1

    const newdata = () => {
        a++
        console.log(a);
        
    }

return newdata
}
const increment = add()

increment()
increment()
increment()
increment()
increment()


const bank = () => {
    let intial = 10000

const newbalance = () => {
    intial -= 1000
console.log(intial);

}

return newbalance
}

const debit = bank()

debit()
debit()
debit()
debit()