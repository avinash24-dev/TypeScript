const isAnagramSort = (str1, str2) => {
  const charSort = (str) => {
    return str
      .toLowerCase()
      .split("")
      .filter((s) => s !== " ")
      .sort()
      .join("");
  };

  return charSort(str1) === charSort(str2);
};

console.log(isAnagramSort("listen", "silents")); // true
