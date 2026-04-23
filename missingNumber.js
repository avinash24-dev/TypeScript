const missingNumber = (arr) => {
  const len = arr.length + 1;
  const actualSum = arr.reduce((tot, num) => tot + num, 0);
  const expectedSum = (len * (len + 1)) / 2;
  const missingNumber = expectedSum - actualSum;
  console.log(missingNumber);
};

const arr = [1, 2, 3, 4, 6];
missingNumber(arr);
