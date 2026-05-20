const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];


const unique1 = [...arr1.filter((el)=> !arr2.includes(el)), ...arr2.filter((el)=> !arr1.includes(el))]
console.log(unique1);