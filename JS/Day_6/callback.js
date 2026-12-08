//Task 1
console.log("Task 1")
const username = () => {
    console.log("Hello Mukund, Welcome to JavaScript!")
}

username();

//Task 2
console.log("Task 2")
const outer = () => {
    let a = 0;
const inner = () => {
        a++;
        console.log(a);
    }
return inner
}
const counter = outer();
counter();
counter();
counter();
counter();
counter();

//Task 3
console.log("Task 3")
let i = 7;
const myPromise = new Promise((resolve, reject) => {
    if(i%2==0){
        resolve("Even Number");
    }else{
        reject("Odd Number");
    }
})
myPromise.then((data) => {
    console.log(data);
}).catch((error) => {
    console.error(error);
});
