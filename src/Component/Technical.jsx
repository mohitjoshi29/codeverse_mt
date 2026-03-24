// Technical.jsx
// 1. Reverse a string

const str="mohit joshi";

console.log(str.split("").reverse().join(""))

// ------------------------------------------------

// 2. Find the maximum number in an array

const arr=[12,37,56576,74,59,97,65,465];

console.log(Math.max(...arr))

// ------------------------------------------------

// 3. Remove duplicates from an array

const arr1=[1,1,2,3,4,5,5,2,2,6,7,2,7,8,8,8];

console.log([...new Set(arr1)])