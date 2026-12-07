//Task 1
console.log("Task 1");
const arr1 = [3, 5, 9, 10, 12, 14];
arr1.forEach((e,i) =>{
    if(e % 3 === 0){
        console.log(e);
    }
});

//Task 2
console.log("Task 2");
const objarr = [{ course: "react", price: 7000 },{ course: "JS", price: 5000 },{ course: "Node", price: 36000 },
    { course: "HTML", price: 35000 },{ course: "CSS", price: 7000 }];
const data = objarr.map((e) => {
    return e.course;
});
console.log(data);

//Task 3
console.log("Task 3");
const arr2 = [{ course: "react", price: 7000 },{ course: "JS", price: 5000 },{ course: "Node", price: 36000 },
    { course: "HTML", price: 35000 },{ course: "CSS", price: 7000 }];
const data2 = arr2.find((e) => {
    return e.price > 30000;
});
console.log(data2);

//Task 4
console.log("Task 4");
const arr3 = [{ course: "react", price: 7000 },{ course: "JS", price: 5000 },{ course: "Node", price: 36000 },
    { course: "HTML", price: 35000 },{ course: "CSS", price: 7000 }];
const data3 = arr3.filter((e) => {
    return e.price <= 7000;
});
console.log(data3);


//Task 5
console.log("Task 5");
const objarr1 = [{ name: "React", price: 35000 },{ name: "JS", price: 5000 },{ name: "CSS", price: 8000 },
    { name: "Node", price: 45000 },{ name: "HTML", price: 3000 }];
const Firstmatch = objarr1.find((e) => {return e.price >= 5000 && e.price <= 10000;

});
console.log("First match:", Firstmatch);
const Allmatches = objarr1.filter((e) => {return e.price >= 5000 && e.price <= 10000;
});
console.log("All matches:", Allmatches);

//Task 6
console.log("Task 6");
const marks = [45, 60, 75];
const updatedMarks = marks.map((mark) => {
    return mark + 5;
});

console.log(updatedMarks);