const firstNonRepeating = (arr) => {
  const freq = {};

  for (let item of arr) {
    freq[item] = (freq[item] || 0) + 1;
  }

  for (let item in freq) {
    if (freq[item] == 1) {
      console.log(item);
      return false;
    }
  }
};

const nums = [2, 1, 3, 4, 2, 3, 5, 4];
firstNonRepeating(nums);
