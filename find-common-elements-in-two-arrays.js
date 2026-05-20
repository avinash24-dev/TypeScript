const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];

// let arr = [];

// for(let i=0; i<arr1.length;i++){
//   const match = arr2.find((el)=> arr1[i] === el);
//   if (match){
//     arr.push(match)
//   } 
// }
// console.log(arr);

const common = arr1.filter((el)=> arr2.includes(el))
console.log(common);