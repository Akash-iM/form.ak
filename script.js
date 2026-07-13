console.log("Hello, World!");

//refrence datatypes

//1 objects

let course = {
    title: "PYTHF50",
    description: "Python full stack development",
    rating: 5,
}
console.log(course);
console.log(typeof (course));
console.log(course.title);
console.log(course.description);
console.log(course.rating);

//2 arrays

let a = ["PYTHON", "JAVA", "C++", "C#"];
console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);

//3 functions

function createCourse(coursename) {
    console.log("Creating course:" + coursename);
}

createCourse("PYTHON");
/////////////////////////////////////////////////////////////////////////
{
    let z = 10;
    var o = 20;
    const v = 30;
}
function hello() {
    let x = 10;
    console.log(x);
}

hello();
///////////////////////////////////////////////////////////////////////

function add(a, b) {
    return a + b;
}

console.log(add);

//////////////////////////////////////////////////////////////////////

function add(a, b) {
    return a + b;
}
console.log(add(5, 10));
/////////////////////////////////////////////////////////////////////////

console.log(add);
console.log(add(10, 10));

let add1 = function add(a, b) {
    return a + b;
}
////////////////////////////////////////////////////////////////////////

function add(a, b) {
    return a + b;
}
function diff(a, b) {
    return a - b;
}
function operate(operationFunc, a, b) {
    operationFunc(a, b);
}

console.log(operate(add, 10, 20));
////////////////////////////////////////////////////////////////////////

console.log("start");

setTimeout(() => {
    console.log("hello");
}, 10000);

console.log("end");

/////////////////////////////////////////////////////////////////////////