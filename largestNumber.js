const a = [1,2,3,4,5,22,12];

// const largestNumber = (arr) => {
//     return Math.max(...arr);
// };

const thirdLargestNumber = (arr) => {
    let largest = -Infinity;
    let secondLargest = -Infinity;
    let thirdLargest = -Infinity;

    for(let i = 0; i< arr.length; i++){
        if(arr[i] > largest){
            thirdLargest = secondLargest;
            secondLargest = largest;
            largest = arr[i];
        } else if(arr[i] > secondLargest && arr[i] !== largest){
            thirdLargest = secondLargest;
            secondLargest = arr[i];
        } else if(arr[i] > thirdLargest && arr[i] !== secondLargest && arr[i] !== largest){
            thirdLargest = arr[i];
        }
    }
    return thirdLargest;
};

console.log('Third Largest Number:', thirdLargestNumber(a));


const secondLargestNumber = (arr) => {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for(let i = 0; i< arr.length; i++){
        if(arr[i] > largest){
            secondLargest = largest;
            largest = arr[i];
        } else if(arr[i] > secondLargest && arr[i] !== largest){
            secondLargest = arr[i];
        }
    }
    return secondLargest;
};

console.log('Second Largest Number:', secondLargestNumber(a));


const largestNumber = (arr) => {
    let largest = arr[0];

    for(let i = 0; i< arr.length; i++){
        if(arr[i] > largest){
            largest = arr[i];
        }
    }
    return largest;
};

console.log('Largest Number:', largestNumber(a));