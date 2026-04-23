const revString = (str) => {
  let rev = "";

  // APPROCH 1
  // const rev = str.split("").reverse().join('');

  // APPROCH 2
  for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
  }

  console.log("--->", rev);
};

const str = "Hello, World!";
revString(str);
