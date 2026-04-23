let sum = 0;
const sumNastedArray = (arr) => {
  for (let item of arr) {
    if (Array.isArray(item)) {
      sumNastedArray(item);
    } else {
      sum += item;
    }
  }
  return sum;

  //   const sum = arr.flat(Infinity).reduce((a, b) => a + b, 0);
};

const arr = [1, [2, 3], [4, [5, 6]], 7];
console.log(sumNastedArray(arr));
