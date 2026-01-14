// sorted
function twoSum(arr, target) {
  let i = 0;
  let j = arr.length - 1;
  let sum;

  while (i < j) {
    sum = arr[i] + arr[j];

    if (sum == target) {
      return [i, j];
    } else if (sum > target) {
      j--;
    } else {
      i++;
    }
  }
}
// console.log(twoSum([2, 5, 7, 11, 15], 9));

// find min with unsorted
function findMin(arr) {
  let min = arr[0];
  let i = 1;

  while (i < arr.length) {
    if (arr[i] < min) {
      min = arr[i];
    }
    i++;
  }
  return min;
}
// console.log(findMin([5, 7, 11, 15, 3]));

// find max with unsorted
function findMax(arr) {
  let max = arr[0];
  let i = 1;

  while (i < arr.length) {
    if (arr[i] > max) {
      max = arr[i];
    }
    i++;
  }
  return max;
}
// console.log(findMax([5, 7, 11, 15, 3]));

// reverse with unsorted
function reverseArray(arr) {
  let j = arr.length - 1;
  let i = 0;
  let temp;

  while (i < j) {
    temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    i++;
    j--;
  }
  return arr;
}
// console.log(reverseArray([3, 5, 7, 11, 15, 2]));

// remove with sorted
function removeDuplicateElements(arr) {
  let i = 0;
  let j = 1;

  while (j < arr.length) {
    if (arr[j] !== arr[i]) {
      i++;
      arr[i] = arr[j];
    }
    j++;
  }
  arr.length = i + 1;
  return arr;
}
// console.log(removeDuplicateElements([1, 1, 1, 2, 2, 3, 4, 5]));

// merge sorted array
function mergeArray(arr1, arr2) {
  let i = 0;
  let j = 0;
  let newArr = [];

  while (arr1.length > i && arr2.length > j) {
    if (arr1[i] > arr2[j]) {
      newArr.push(arr2[j]);
      j++;
    } else {
      newArr.push(arr1[i]);
      i++;
    }
  }

  while (i < arr1.length) {
    newArr.push(arr1[i]);
    i++;
  }
  while (j < arr2.length) {
    newArr.push(arr2[j]);
    j++;
  }

  return newArr;
}
console.log(mergeArray([1, 2, 3, 3], [6, 7, 8, 10, 11]));
