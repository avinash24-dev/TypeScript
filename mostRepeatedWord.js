const str = "hello world";

function mostRepeatedChar(str) {
  const freq = {};
  for (let key of str) {
    if (key === " ") continue; // ignore space
    freq[key] = (freq[key] || 0) + 1;
  }

  console.log(freq);

  let maxChar = "";
  let maxCount = 0;

  for (let key in freq) {
    console.log('kk', key);
    if (freq[key] > maxCount) {
      maxCount = freq[key];
      maxChar = key;
    }
  }

  return { key: maxChar, count: maxCount };
}

console.log(mostRepeatedChar(str));
