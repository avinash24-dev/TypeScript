const findSpec = (arr, ele) => {
  //   const res = arr.indexOf(ele);
  //   console.log(res);

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] == ele) {
      console.log(i);
    }
  }
};

const fruits = ["apple", "banana", "cherry"];

findSpec(fruits, "banana");
