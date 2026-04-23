const findLongestWord = (str) => {
  const arr = str.split(" ");

//   return arr.sort((a, b) => a.length - b.length)[1];

  let min = arr[0];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i].length < min.length) {
      min = arr[i];
    }
  }
  return min;
};

console.log('---',
  findLongestWord("The quick brown ab foxfoxfox jumps over the lazy dog "),
);
