const findLongestWord = (str) => {
  const arr = str.split(" ");

//   return arr.sort((a, b) => b.length - a.length)[0];

    let max = "";
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i].length > max.length) {
        max = arr[i];
      }
    }
    return max;
};

console.log(
  findLongestWord("The quick brown foxfoxfox jumps over the lazy dog"),
);
