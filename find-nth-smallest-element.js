const indexing = {
  largestNumber: 1,
  secondLargestNumber: 2,
  thirdLargestNumber: 3,
};

const sortArray = (arr, position) => {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  console.log(`${position} is ${arr[arr.length - position]}`);
};

const a = [1, 2, 3, 4, 5, 22, 12];
sortArray(a, indexing["thirdLargestNumber"]);
