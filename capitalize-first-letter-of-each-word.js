const capitalizeWords = (str) => {
  const arr = str.split(" ");
  const res = arr.map((word)=>word.charAt(0).toUpperCase()+word.slice(1)).join(' ');
  console.log(res);
};

console.log(capitalizeWords("hello world from javascript"));
