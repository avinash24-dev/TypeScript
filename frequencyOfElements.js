// const arr = [1, 2, 2, 3, 4, 4, 4, 5];

// const frequency = {};

// for (let num of arr) {
//   frequency[num] = (frequency[num] || 0) + 1;
// }

// console.log(frequency);

// ------------------------------------------------------------------------------------------------

const removeDuplicateElements = (data) => {
  let removedDuplicate = [];
  for (let key in data) {
    if (data[key] <= 1) {
      removedDuplicate.push(key);
    }
  }

  console.log("Removed Duplicate Elements", removedDuplicate);
};

const findDuplicateElements = (data) => {
  let duplicateEle = [];
  for (let key in data) {
    if (data[key] > 1) {
      duplicateEle.push(key);
    }
  }
  console.log("Duplicate Elements", duplicateEle);
};

const allValues = (data)=>{
  let result = [];
  for(let key in data){
    result.push(key);
  }
  console.log('All Values', result);
}


const arr = [1, 2, 2, 3, 4, 4, 4, 5];

const frequency = arr.reduce((acc, num) => {
  acc[num] = (acc[num] || 0) + 1;
  return acc;
}, {});

console.log('Frequency of Elements', frequency);
findDuplicateElements(frequency);
removeDuplicateElements(frequency);
allValues(frequency)

// ==============================================================================

const freq = (str) => {
  const arr = str.split("").filter(item => item != " ");

  const fre = arr.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});
  console.log(fre);
};

freq("aabbccdef gghhhjkll");

