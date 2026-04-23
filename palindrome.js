const isPalindrome = (str) => {
  const rev = str.split("").reverse().join("");
  if (rev === str) {
    console.log("String is Palindrome -- ", str);
  } else {
    console.log("String is not Palindrome -- ", str);
  }
};

isPalindrome("mom2");
