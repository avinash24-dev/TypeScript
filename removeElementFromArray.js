const arr = [1, 2, 3, 4, 5];

// Method 1: Using a loop to find and remove the element
const removeElementFromArray = (array, element) => {
  // const as =  array.filter(el=> el != element);
  // console.log('ww', as);
  // return

  for (let i = 0; i < array.length; i++) {
    if (array[i] === element) {
      array.splice(i, 1);
      return true; // Element removed successfully
    }
  }
  return false; // Element not found in the array
};

// const removeElementFromArray = (array, element) => {
//     const index = array.indexOf(element);
//     if (index !== -1) {
//         array.splice(index, 1);
//         return true; // Element removed successfully
//     }
//     return false; // Element not found in the array
// };

console.log("Original Array:", arr);
const elementToRemove = 3;
const result = removeElementFromArray(arr, elementToRemove);

if (result) {
  console.log(`Element ${elementToRemove} removed. Updated Array:`, arr);
} else {
  console.log(`Element ${elementToRemove} not found in the array.`);
}
