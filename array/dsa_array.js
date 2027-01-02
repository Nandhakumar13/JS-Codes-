// Array fundamentals and iteration
//  Find the largest element in an array.

function findMax(arr) {
  let max = -Infinity;

  for (const elem of arr) {
    if (max < elem) {
      max = elem;
    }
  }

  return max;
}

// console.log("=== find largest element present in the array", findMax([4,6,7,2,6,-2,0,1,9,13]));

function findMin(arr) {
  let min = Infinity;

  for (const elem of arr) {
    if (min > elem) {
      min = elem;
    }
  }

  return min;
}

// method 02
function findMin02(arr) {
  if (arr.length == 0) return "Empty array";

  return arr.reduce((min, curr) => {
    return min > curr ? curr : min;
  }, Infinity);
}

// 3. Find the second largest element.

function secondLargest(arr) {
  let fMax = arr[0];
  let sMax = null;

  for (const elem of arr) {
    if (elem > fMax) {
      sMax = fMax;
      fMax = elem;
    } else if (elem < fMax && sMax < elem) {
      sMax = elem;
    }
  }
  return sMax;
}

// console.log("=== find second largest element present in the array", secondLargest([5, 5,5,4]));

// 4 second smallest element

function secondSmallest(arr) {
  if (arr.length == 0) return "Empty Array";

  let fMin = arr[0];
  let sMin = Infinity;

  for (let elem of arr) {
    if (elem < fMin) {
      sMin = fMin;
      fMin = elem;
    } else if (elem > fMin && elem < sMin) {
      sMin = elem;
    }
  }

  return sMin;
}

// console.log("=== find second smallest element present in the array", secondSmallest([-10, -5, -20, -2]));

// 5. Reverse an array.

function reverseArr(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr;
}

function reverseArr02(arr) {
  let res = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    res.push(arr[i]);
  }
  return res;
}

function reverseArr03(arr) {
  return arr.reverse();
}
// console.log("Reverse array", reverseArr([1,2,4,5,6]));
// console.log("Reverse array", reverseArr02([1,2,4,5,6]));
// console.log("Reverse array", reverseArr03([1,2,4,5,6]));

// let a = 10;
// let b = 10;

// a ^= b;
// b ^= a;
// a ^= b;

// console.log(a, b);

// swap two elements

// a = a + b;
// b = a - b;
// a = a - b;

// 6. Calculate the sum of array elements.

function sumOfArr(arr) {
  let sum = 0;
  for (const elem of arr) {
    sum += elem;
  }

  return sum;
}

function sumArr02(arr) {
  return arr.reduce((acc, elem) => {
    return acc + elem;
  }, 0);
}

// console.log("=== Sum of elements in array", sumOfArr([1,2,3,4]));
// console.log("=== Sum of elements in array", sumArr02([1,2,3,4]));

// 7. Calculate the average of array elements

function aveArr(arr) {
  let n = arr.length;
  if (n == 0) return "Empty array";

  let sum = 0;
  for (const elem of arr) {
    sum += elem;
  }
  return sum / n;
}

function aveArr02(arr) {
  let n = arr.length;
  if (n == 0) return "Empty array";
  let sum = arr.reduce((acc, elem) => acc + elem, 0);
  return sum / n;
}

// console.log("Average of array element", aveArr([1,2,3,4]))
// console.log("Average of array element", aveArr([10, 20, 30, 40, 50]))
// console.log("Average of array element", aveArr02([10, 20, 30, 40, 50]))

// 8. Count even and odd numbers.

function countEvenOddnum(arr) {
  let resObj = { odd: 0, even: 0 };
  // console.log(resObj.odd);

  for (let elem of arr) {
    if (elem % 2 == 0) {
      resObj.even += 1;
    } else {
      resObj.odd += 1;
    }
  }

  return resObj;
}

function countEvenOddnum02(arr) {
  return arr.reduce(
    (acc, elem) => {
      if (elem % 2 == 0) acc.even += 1;
      else acc.odd += 1;
      return acc;
    },
    { odd: 0, even: 0 },
  );
}

// console.log("Count odd and even numbers in the given array", countEvenOddnum([1, 2, 3, 4, 5, 6]));
// console.log("Count odd and even numbers in the given array", countEvenOddnum02([1, 2, 3, 4, 5, 6]));

// 9. Find the second largest element (revisit with edge cases)

function secondLargestElem(arr) {
  if (arr.length < 2) return null;
  let fMax = arr[0];
  let sMax = null;

  for (const elem of arr) {
    if (elem > fMax) {
      sMax = fMax;
      fMax = elem;
    } else if (elem < fMax && (elem > sMax || sMax === null)) {
      sMax = elem;
    }
  }

  return sMax;
}

// console.log("=== find second larget element in the array", secondLargestElem([10, 5, 20, 8, 20, 15]));

// 9. Count positive, negative and zero elements.

function countPosNeg(arr) {
  let obj = { positive: 0, negative: 0, zero: 0 };

  for (const elem of arr) {
    if (elem < 0) obj.negative += 1;
    else if (elem > 0) obj.positive += 1;
    else obj.zero += 1;
  }
  return obj;
}

function countPosNeg02(arr) {
  return arr.reduce(
    (acc, elem) => {
      if (typeof elem === "number" || Number.isFinite(elem)) {
        if (elem < 0) acc.negative += 1;
        else if (elem > 0) acc.positive += 1;
        else acc.zero += 1;
      }

      return acc;
    },
    { positive: 0, negative: 0, zero: 0 },
  );
}

// console.log(
//   "Count positive, negative, zero",
//   countPosNeg([10, -5, 0, 20, -8, 0, 15, -3]),
// );
// console.log(
//   "Count positive, negative, zero",
//   countPosNeg02([10, -5, 0, 20, -8, 0, 15, -3]),
// );

// 10: Check whether an array is sorted.

function isSorted(arr) {
  let n = arr.length;

  if (n <= 1) return true;

  for (let i = 1; i < n; i++) {
    if (arr[i] < arr[i - 1]) {
      return false;
    }
  }
  return true;
}

// console.log("Is array sorted in non-decreasing order", isSorted([1, 2, 3, 4, 5]))
// console.log("Is array sorted in non-decreasing order", isSorted([5, 4, 3, 2, 1]))

// 11. Remove duplicates from a sorted array.

function removeDuplicate(arr) {
  let n = arr.length;
  let resArr = [];
  for (let i = 0; i < n; i++) {
    if (resArr.indexOf(arr[i]) == -1) {
      resArr.push(arr[i]);
    }
  }

  return resArr;
}

function removeDuplicate02(arr) {
  let resArr = [];
  for (const elem of arr) {
    // console.log(resArr.length, resArr[resArr.length - 1] , elem,resArr[resArr.length - 1] !== elem);
    if (resArr.length === 0 || resArr[resArr.length - 1] !== elem) {
      resArr.push(elem);
    }
  }

  return resArr;
}

function removeDuplicate03(arr) {
  let n = arr.length;
  let i = 0;
  for (let j = 0; j < n; j++) {
    if (arr[j] !== arr[j + 1]) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  return arr.slice(0, i);
}

function removeDuplicate04(arr) {
  let i = 0;
  let n = arr.length;

  for (let j = 1; j < n; j++) {
    if (arr[j] !== arr[i]) {
      i++;
      arr[i] = arr[j];
    }
  }

  // return `${i+1}, ${arr.slice(0,i+1)}`;
  return arr.slice(0, i + 1);
}

// console.log("===  remove duplicates from the sorted array", removeDuplicate([1, 1, 2, 2, 3, 4, 4, 5]));
// console.log("===  remove duplicates from the sorted array", removeDuplicate02([1, 1, 2, 2, 3, 4, 4, 5]));
// console.log("===  remove duplicates from the sorted array", removeDuplicate03([1, 1, 2, 2, 3, 4, 4, 5]));
// console.log("===  remove duplicates from the sorted array", removeDuplicate04([1, 1, 2, 2, 3, 4, 4, 5]));

// Problem 12 — Find the frequency of each element.

function findFreq(arr) {
  let map = new Map();

  for (const elem of arr) {
    map.set(elem, (map.get(elem) || 0) + 1);
  }

  return map;
}

// console.log("Frequency of element in the array", findFreq([1,2,3,2,3,5,7,1]));

// 13. Find the index of a given element.

function findIndex(arr, k) {
  if (arr.length == 0) return -1;

  for (const elem of arr) {
    if (elem == k) return arr.indexOf(k);
  }
  return -1;
}

function findIndex02(arr, k) {
  // if(arr.length === 0) return -1;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === k) return i;
  }
  return -1;
}

// console.log("Find the index of given element in the array", findIndex([10, 20, 30, 40],30));
// console.log("Find the index of given element in the array", findIndex02([10, 20, 30, 40],30));
// console.log("Find the index of given element in the array", findIndex02([10, 20, 30, 40],50));
// console.log("Find the index of given element in the array", findIndex02([],50));

// 14. Linear search in an array.

function linearSearch(arr, k) {
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    if (arr[i] == k) return true;
  }

  return false;
}

// console.log("Linear Search on array elements", linearSearch([1, 2, 3, 4, 5],3))
// console.log("Linear Search on array elements", linearSearch([1, 2, 3, 4, 5],9))

// 15. Find the missing number from 1 to N.

function findTheMissingNumber(arr) {
  let n = arr.length;
  let o = n + 1;
  let sum = (o * (o + 1)) / 2;
  let loopSum = 0;

  for (let i = 0; i < n; i++) {
    loopSum += arr[i];
  }

  return sum - loopSum;
}

function findMissingNumber02(arr) {
  let n = arr.length + 1;
  let XORAll = 0;
  let XORArray = 0;

  for (let i = 1; i <= n; i++) {
    XORAll ^= i;
  }
  for (const elem of arr) {
    XORArray ^= elem;
  }

  return XORAll ^ XORArray;
}

// console.log("find missing number from an array 1 to N", findTheMissingNumber([1,3,4,5,6]));
// console.log("find missing number from an array 1 to N", findMissingNumber02([1,3,4,5,6]));

// 16. Move all zeroes to the end.

function moveZero(arr) {
  if (arr.length === 0) return "Empty Array";
  let i = 0;
  let n = arr.length;

  for (let j = 0; j < n; j++) {
    if (arr[j] !== 0) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  return arr;
}

// console.log("Move zeros to the end of the array", moveZero([1,2,0,0,2,0,5,2,7,9]));

// 17. Move all negative numbers to one side.

function moveNegElem(arr) {
  let n = arr.length;
  let i = 0;

  for (let j = 0; j < n; j++) {
    if (arr[j] >= 0) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }

  return arr;
}

// console.log("move neg elements from an array to the end", moveNegElem([-1,3,5,-4,-2,0,1]));

// 18. Rotate an array by one position.

function rotateArrByOnePosition(arr, k) {
  let n = arr.length;
  if (n <= 1) return arr;

  k = k % n;

  if (k === 0) return arr;

  console.log(rotateArr(arr, 0, n - 1));
  console.log(rotateArr(arr, 0, k - 1));
  console.log(rotateArr(arr, k, n - 1));
  // console.log(rotateArr(arr,n,k-1));

  return arr;
}

function rotateArr(arr, l, r) {
  while (l < r) {
    [arr[l], arr[r]] = [arr[r], arr[l]];
    l++;
    r--;
  }
  return arr;
}

// console.log("Rotate array by one position", rotateArrByOnePosition([1, 2, 3, 4, 5],2));

// 20. Merge two sorted arrays.

function mergeSortedArr(arr1, arr2) {
  let m = arr1.length;
  let n = arr2.length;

  let k = m + n - 1;

  let i = m - 1;
  let j = n - 1;

  while (i >= 0 && j >= 0) {
    if (arr1[i] > arr2[j]) {
      arr1[k] = arr1[i];
      i--;
    } else {
      arr1[k] = arr2[j];
      j--;
    }
    k--;
  }
  return arr1;
}

function mergeSortArray02(arr1, arr2) {
  let i = 0;
  let j = 0;
  let res = [];

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      res.push(arr1[i]);
      i++;
    } else {
      res.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    res.push(arr1[i++]);
  }

  while (j < arr2.length) {
    res.push(arr2[j++]);
  }

  return res;
}

// console.log("Merge sorted array", mergeSortedArr([1,3,5,7], [2,4,6,8]));
// console.log("Merge sorted array", mergeSortArray02([1,3,5,7], [2,4,6,8]));
// function mergeSortArr(arr){
//     if(arr.length <= 1) return arr;

//     let med = Math.floor(arr.length / 2);
//     let left = mergeSortArr(arr.slice(0,med));
//     let right = mergeSortArr(arr.slice(med));

//     return mergeArray(left,right);
// }

// function mergeArray(left,right){
//     let resArr = [];
//     let i = 0;
//     let j = 0;
//     while(left.length > i && right.length >j){
//         if(left[i] <= right[j]){
//             resArr.push(left[i]);
//             i++;
//         }else{
//             resArr.push(right[j]);
//             j++;
//         }
//     }

//     return resArr.concat(left.slice(i).concat(right.slice(j)));
// }

// console.log("Merge sort array", mergeSortArr([1, 3, 5, 7,2, 4, 6, 8]));
// console.log("Merger two sorted array", mergeArray([1, 3, 5, 7],[2, 4, 6, 8]));

// 21. Two Sum.

function twoSum(arr, k) {
  let map = new Map();
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let diff = k - arr[i];

    if (map.has(diff)) {
      res.push([map.get(diff), i]);
    }

    map.set(arr[i], i);
  }

  console.log(map);
  return res;
}

// console.log("two sum problem", twoSum([3,2,4,5,6,9],9));

// sum of digits

function sumDigits(num) {
  let arr = num
    .toString()
    .split("")
    .map((elem) => Number(elem));
  console.log("arr is", arr);

  return sumCal(arr, 0);
}

function sumCal(arr, index, sum = 0) {
  if (arr.length == index) {
    // console.log(sum);
    return sum;
  }
  sum += arr[index];
  return sumCal(arr, index + 1, sum);
}

// console.log("sum of digits", sumDigits(192));

// 22. Find duplicate elements in an array.

function findDuplicateElem(arr) {
  let hashMap = new Map();

  for (const elem of arr) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }
  let res = [];
  for (const [key, value] of hashMap) {
    if (value > 1) {
      res.push(key);
    }
  }

  return res;
}

function findDuplicateElem02(arr) {
  let seen = new Set();
  let duplicates = new Set();

  for (const elem of arr) {
    if (seen.has(elem)) {
      duplicates.add(elem);
    } else {
      seen.add(elem);
    }
  }

  return [...duplicates];
}
// console.log("find duplicate elements present in the given array", findDuplicateElem([1, 1, 1, 2, 2, 3]) );
// console.log("find duplicate elements present in the given array", findDuplicateElem02([1, 1, 1, 2, 2, 3]) );

function firstRepeatingElem(arr) {
  let hashMap = new Map();

  for (const elem of arr) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }

  for (const [key, value] of hashMap) {
    if (value > 1) return key;
  }

  return -1;
}

function firstRepeatingElem02(arr) {
  let seen = new Set();

  for (const elem of arr) {
    if (seen.has(elem)) {
      return elem;
    }
    seen.add(elem);
  }
}

// console.log("Find first repeating element", firstRepeatingElem([10, 5, 3, 4, 3, 5, 6]));
// console.log("Find first repeating element", firstRepeatingElem02([10, 5, 3, 4, 3, 5, 6]));

// 24. Find the first non-repeating element.

function firstNonRepeatingElem(arr) {
  let hashMap = new Map();

  for (const elem of arr) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }

  for (const [key, value] of hashMap) {
    if (value == 1) return key;
  }

  return -1;
}

// console.log("first non repeating element",firstNonRepeatingElem([10, 5, 3, 4, 3, 5, 6]));

// Problem 25: Find All Unique Elements in an Array
function findAllUniqueElem(arr) {
  let hashMap = new Map();
  let res = [];

  for (const elem of arr) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }

  for (const elem of arr) {
    if (hashMap.get(elem) == 1) {
      res.push(elem);
    }
  }

  return res;
}

// console.log("find all unique element", findAllUniqueElem([1, 2, 3, 2, 4, 5, 1]));

// 31. Find the most frequent element.

function mostFreqElem(arr) {
  let map = new Map();
  for (const elem of arr) {
    map.set(elem, (map.get(elem) || 0) + 1);
  }

  let max = 0;
  let maxElem = -1;

  for (const elem of arr) {
    console.log(map.get(elem), elem);

    if (map.get(elem) >= max) {
      max = map.get(elem);
      maxElem = elem;
    }
  }

  return maxElem;
}

// console.log("Most frequent element present in the arr", mostFreqElem([1,2,4,2,1,4,6,2,4,1,1]));

// next palindrome number

function nextPalindromeNum(num) {
  let n = num + 1;

  while (true) {
    let str = String(n);
    let revStr = str.split("").reverse().join("");

    if (str === revStr) {
      return n;
    }

    n++;
  }
}

// console.log("Next nearest palindrome number", nextPalindromeNum(121));
// console.log("Next nearest palindrome number", nextPalindromeNum(1221));

// 26. Find the intersection of two arrays
function findIntersection(arr1, arr2) {
  let set = new Set();
  for (const elem of arr1) {
    if (arr2.indexOf(elem) !== -1) {
      set.add(elem);
    }
  }
  return [...set];
}

function findIntersection02(arr1, arr2) {
  let lookUpSet = new Set(arr2);
  let res = new Set();

  for (const elem of arr1) {
    if (lookUpSet.has(elem)) {
      res.add(elem);
    }
  }

  return [...res];
}

// console.log("Intersection of two elements",findIntersection([4, 5, 6, 5, 7], [5, 5, 4, 8]) )
// console.log("Intersection of two elements",findIntersection02([4, 5, 6, 5, 7], [8]) )

// 27. Find the union of two arrays.

function findUnionOfTwoArr(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}

// console.log("Union of two arrays", findUnionOfTwoArr([2,2,4,3],[1,4,3,2]));

// 28. Find the difference between two arrays.

function findTheDiff(arr1, arr2) {
  let res = new Set();
  let lookUpSet = new Set(arr2);
  for (const elem of arr1) {
    if (!lookUpSet.has(elem)) {
      res.add(elem);
    }
  }

  return [...res];
}

// console.log("find diff of two element", findTheDiff([2,2,4,3,5],[1,4,3,2]));

// 32. Find the least frequent element.

function leastFreqElem(arr) {
  let hashMap = new Map();

  for (const elem of arr) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }

  let min = 1;
  for (const elem of arr) {
    console.log(hashMap.get(elem), elem);
    if (min >= hashMap.get(elem)) {
      return elem;
    }
  }
}

// console.log("Least frequent element ", leastFreqElem([1, 2, 2, 3, 3, 3, 4]))

// 33. Find the longest consecutive sequence.

function longConSeq(arr) {
  if (arr.length === 0) return 0;
  let sortArr = [...arr].sort((a, b) => a - b);
  let modArr = [...new Set(sortArr)];
  console.log(modArr, arr);
  let count = 1;
  let maxCount = 1;
  for (let i = 0; i < modArr.length; i++) {
    // console.log(modArr[i],modArr[i+1], modArr[i+1] - 1,i);

    if (modArr[i + 1] !== undefined && modArr[i + 1] - modArr[i] == 1) {
      count++;
      maxCount = Math.max(count, maxCount);
    } else {
      count = 1;
    }
  }

  return maxCount;
}

function longConSeq02(arr) {
  if (arr.length === 0) return 0;

  let setArr = new Set(arr);
  let maxCount = 0;

  for (const num of setArr) {
    if (!setArr.has(num - 1)) {
      let currNum = num;
      let count = 1;

      while (setArr.has(currNum + 1)) {
        currNum++;
        count++;
      }
      maxCount = Math.max(count, maxCount);
    }
  }

  return maxCount;
}

// console.log("Longest Consequtive Sequence", longConSeq([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));
// console.log("Longest Consequtive Sequence", longConSeq02([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));

// 34. Check whether two arrays are equal.

function areArraysEqual(arr1, arr2) {
  let n1 = arr1.length;
  let n2 = arr2.length;

  if (n1 !== n2) return false;

  let hashMap = new Map();

  for (const elem of arr1) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }

  for (const elem of arr2) {
    if (!hashMap.get(elem)) return false;
    if (hashMap.get(elem)) {
      hashMap.set(elem, hashMap.get(elem) - 1);
    }
  }

  return true;
}

// console.log("Check arrays are equal", areArraysEqual([1, 2, 3],[3, 2, 1]));
// console.log("Check arrays are equal", areArraysEqual([1, 2, 3, 3]	,[1, 2, 2, 3]));

// 35. Find pairs with a given sum.\

function findPairSum(arr, k) {
  let hashMap = new Map();
  let res = [];

  for (const elem of arr) {
    let diff = k - elem;
    if (hashMap.has(diff)) {
      res.push([diff, hashMap.get(diff)]);
    }
    hashMap.set(elem, diff);
  }
  return res;
}

// console.log("Find the pair of sum", findPairSum([1, 2, 3, 4, 5, 6],7));

// 36. Find pairs with a given difference.

function findPairDiff(arr, k) {
  let hashMap = new Map();
  let res = [];

  for (const elem of arr) {
    let diff = k + elem;

    if (hashMap.has(diff)) {
      res.push([diff, hashMap.get(diff)]);
    }

    hashMap.set(elem, diff);
  }

  return res;
}

// console.log("Diff pair of elem", findPairDiff([1, 5, 3, 4, 2],2))

// 37. Find the single number when all other elements appear twice.
function findSingleNum(arr) {
  let xorElem = 0;

  for (const elem of arr) {
    xorElem ^= elem;
  }

  return xorElem;
}

// console.log("Find the single number when all other elements appear twice", findSingleNum([-1, 2, -1, 3, 2]));

// 38. Find two numbers appearing once while others appear twice.

function appearTwice(arr) {
  let hashMap = new Map();

  for (const elem of arr) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }
  let res = [];
  // for(const elem of arr){
  //     if(hashMap.get(elem) == 1) res.push(elem);
  // }

  for (const [elem, freq] of hashMap) {
    if (freq == 1) res.push(elem);
  }

  return res;
}

function appearTwice02(arr) {
  let xorElem = 0;
  let setBit = 0;
  for (const elem of arr) {
    xorElem ^= elem;
    setBit = xorElem & -xorElem;
    if ((elem & setBit) !== 0) {
      console.log("not zero", elem);
    }

    if ((elem & setBit) === 0) {
      console.log("zero", elem);
    }
  }
}
// console.log("Elements appear once in the array", appearTwice([10, 20, 30, 10, 20, 40]));
// console.log("Elements appear once in the array", appearTwice02([10, 20, 30, 10, 20, 40]));

//Problem 39: Find the Missing and Repeating Numbers

function findMissAndRepeatNum(arr) {
  let res = [];

  for (let i = 0; i < arr.length - 1; i++) {
    // console.log(arr[i],arr[i]+1,arr[i+1]);
    if (arr[i] + 1 !== arr[i + 1]) {
      res.push(arr[i], arr[i] + 1);
      i++;
    }
  }

  return res;
}

function findMissAndRepeatNum02(arr) {
  let n = arr.length;
  let hashMap = new Map();
  let res = [];

  for (const elem of arr) {
    hashMap.set(elem, (hashMap.get(elem) || 0) + 1);
  }
  for (let i = 1; i < n; i++) {
    if (
      hashMap.get(i) == 2 ||
      hashMap.get(i) == 0 ||
      hashMap.get(i) == undefined
    )
      res.push(i);
  }

  return res;
}

// console.log("find the missing and repeating number", findMissAndRepeatNum([1,2,2,4,5]));
// console.log("find the missing and repeating number", findMissAndRepeatNum02([1,2,2,4,5]));

// 40. Count distinct elements in every window of size K.

function countDistinctElem(arr, k) {
  let res = [];
  let n = arr.length;
  for (let i = 0; i <= n - k; i++) {
    let set = new Set();
    for (let j = i; j < i + k; j++) {
      set.add(arr[j]);
    }
    res.push([...set].length);
  }
  return res;
}

function countDistinctElem02(arr, k) {
  let res = [];
  let n = arr.length;
  let map = new Map();
  for (let i = 0; i < k; i++) {
    map.set(arr[i], (map.get(arr[i]) || 0) + 1);
  }
  res.push(map.size);

  for (let i = k; i < n; i++) {
    let outElem = arr[i - k];
    let inElem = arr[i];
    map.set(outElem, map.get(outElem) - 1);
    if (map.get(outElem) == 0) map.delete(outElem);
    map.set(inElem, (map.get(inElem) || 0) + 1);
    res.push(map.size);
  }
  return res;
}
// console.log(countDistinctElem([1, 2, 1, 3, 4, 2, 3],4));
// console.log(countDistinctElem02([1, 2, 1, 3, 4, 2, 3],4));

// Problem 41: Pair with Target Sum in a Sorted Array

function pairWithTargetSum(arr, k) {
  let res = [];
  let hashMap = new Map();
  for (const elem of arr) {
    let diff = k - elem;

    if (hashMap.has(diff)) {
      res.push([diff, hashMap.get(diff)]);
    }

    hashMap.set(elem, diff);
  }

  return res;
}

function pairWithTargetSum02(arr, k) {
  let left = 0;
  let right = arr.length - 1;
  let res = [];

  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum == k) {
      res.push([arr[left], arr[right]]);
      left++;
      right--;
    } else if (sum < k) {
      left++;
    } else {
      right--;
    }
  }

  return res;
}

// console.log("pair with target sum", pairWithTargetSum([1, 2, 4, 6, 8, 9],10));
// console.log("pair with target sum", pairWithTargetSum02([1, 2, 4, 6, 8, 9],10));
// console.log("pair with target sum", pairWithTargetSum02([1, 2, 5, 4],6));

// 42. Three Sum.

function threeSum(arr, k) {
  let sortArr = [...arr].sort((a, b) => a - b);

  console.log(arr, sortArr);

  let n = sortArr.length;
  let res = [];

  for (let i = 0; i < n - 2; i++) {
    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      if (i > 0 && sortArr[i] === sortArr[i - 1]) {
        continue;
      }
      if (sortArr[left] + sortArr[right] + sortArr[i] === k) {
        res.push([sortArr[left], sortArr[right], sortArr[i]]);
        left++;
        right--;
        while (left < right && sortArr[left] === sortArr[left - 1]) {
          left++;
        }
        while (left < right && sortArr[right] === sortArr[right + 1]) {
          right--;
        }
      } else if (sortArr[left] + sortArr[right] + sortArr[i] < k) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
}

// console.log("Three sum problem", threeSum([0, 1, 1, 2, -2], 0));

// 44. Container With Most Water.

function containerWithMostWater(arr) {
  let maxArea = 0;
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let area = Math.min(arr[left], arr[right]) * (right - left);
    maxArea = Math.max(area, maxArea);

    if (arr[left] == arr[right]) {
      left++;
      right--;
    } else if (arr[left] < arr[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxArea;
}

// console.log("container with most water", containerWithMostWater([1,8,6,2,5,4,8,3,7]));

// 45. Trapping Rain Water.

function rainTrap(arr) {
  let n = arr.length;
  let preArr = [];
  let suffarr = [];

  preArr[0] = arr[0];
  suffarr[n - 1] = arr[n - 1];

  for (let i = 1; i < n; i++) {
    preArr[i] = Math.max(preArr[i - 1], arr[i]);
  }

  for (let i = n - 2; i >= 0; i--) {
    suffarr[i] = Math.max(suffarr[i + 1], arr[i]);
  }

  let count = 0;

  for (let i = 0; i < n; i++) {
    count += Math.min(preArr[i], suffarr[i]) - arr[i];
  }

  console.log(preArr, suffarr, count);
}

function rainWaterTrap02(arr) {
  let left = 0;
  let right = arr.length - 1;

  let leftMax = 0;
  let rightMax = 0;

  let water = 0;

  while (left < right) {
    if (arr[left] < arr[right]) {
      leftMax = Math.max(leftMax, arr[left]);
      water += leftMax - arr[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, arr[right]);
      water += rightMax - arr[right];
      right--;
    }
  }
  return water;
}

// console.log("Rain trap problem", rainTrap([0,1,0,2,1,0,1,3,2,1,2,1]));
// console.log("Rain trap problem 02", rainWaterTrap02([0,1,0,2,1,0,1,3,2,1,2,1]));

// 46. Remove duplicates from a sorted array in-place.

function removeDuplicateSortArr(arr) {
  let i = 0;
  for (let j = 0; j < arr.length; j++) {
    if (arr[j] !== arr[j + 1]) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  console.log(arr.splice(0, i));
  return arr.splice(0, i);
}

// console.log("remove duplicate from the sorted array", removeDuplicateSortArr([1,1,2]));

// 47. Sort an array containing 0s, 1s and 2s.

function sortingDuplicateArr(arr) {
  let i = 0;

  for (let j = 0; j < arr.length; j++) {
    if (arr[j] >= arr[j + 1]) {
      console.log(arr[j], arr[i], arr[j + 1]);
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }

  console.log(arr);
}

// console.log("Sorting duplicate arrays", sortingDuplicateArr([2, 0, 2, 1, 1, 0]));

// 47. Sort an array containing 0s, 1s and 2s.

function sortArr012(arr) {
  let a = [];
  let b = [];
  let c = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == 0) {
      a.push(i);
    } else if (arr[i] == 1) {
      b.push(i);
    } else {
      c.push(i);
    }
  }

  console.log(a, b, c);

  let copyArr = structuredClone(arr);

  let index = 0;
  for (const elem of a) {
    arr[index] = copyArr[elem];
    index++;
  }
  for (const elem of b) {
    arr[index] = copyArr[elem];
    index++;
  }
  for (const elem of c) {
    arr[index] = copyArr[elem];
    index++;
  }

  console.log(arr);
}

function sortArr0122(arr) {
  let count0 = 0;
  let count1 = 0;
  let count2 = 0;
  let n = arr.length;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) count0++;
    else if (arr[i] === 1) count1++;
    else count2++;
  }

  let i = 0;
  while (i < count0) {
    arr[i] = 0;
    i++;
  }
  while (i < count0 + count1) {
    arr[i] = 1;
    i++;
  }
  while (i < count1 + count0 + count2) {
    arr[i] = 2;
    i++;
  }

  // console.log(count1, count0, count2,arr);
  return arr;
}

// console.log("sorting array containg 0,1,2", sortArr012([2, 0, 1, 2, 1, 0]));
// console.log("sorting array containg 0,1,2", sortArr0122([2, 0, 1, 2, 1, 0,0]));

// 48. Three-way partitioning.

function threeWayPartitioning(arr, k) {
  let n = arr.length;
  let left = [],
    right = [],
    middle = [],
    res = [];

  for (const elem of arr) {
    if (elem < k) left.push(elem);
    else if (elem > k) right.push(elem);
    else middle.push(elem);
  }
  res = [...left, ...middle, ...right];
  return res;
}

function threeWayPartitioning02(arr, k) {
  let low = 0;
  let mid = 0;
  let high = arr.length - 1;

  while (mid <= high) {
    if (arr[mid] < k) {
      [arr[mid], arr[low]] = [arr[low], arr[mid]];
      low++;
      mid++;
    } else if (arr[mid] > k) {
      [arr[mid], arr[high]] = [arr[high], arr[mid]];
      high--;
    } else {
      mid++;
    }
  }
  return arr;
}

// console.log("three way partioning", threeWayPartitioning([9, 12, 3, 5, 14, 10, 10], 10));
// console.log("three way partioning", threeWayPartitioning02([9, 12, 3, 5, 14, 10, 10], 10));

// 49. Find the closest pair from two sorted arrays.

// brute force approach
function findThePair(arr1, arr2, x) {
  let map = new Map();
  let closestPair = [];
  let minDiff = Infinity;

  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      let sum = arr1[i] + arr2[j];
      let diff = Math.abs(x - sum);

      if (diff < minDiff) {
        minDiff = diff;
        closestPair = [arr1[i], arr2[j]];
      }
    }
  }

  return closestPair;
}

// optimized approach

function findThePair02(arr1, arr2, x) {
  let left = 0;
  let right = arr2.length - 1;

  let closestPair = [];
  let minDiff = Infinity;

  while (left < arr1.length && right >= 0) {
    let sum = arr1[left] + arr2[right];
    let diff = Math.abs(x - sum);

    if (diff < minDiff) {
      minDiff = diff;
      closestPair = [arr1[left], arr2[right]];
    }

    if (sum < x) {
      left++;
    } else if (sum > x) {
      right--;
    } else {
      return [arr1[left], arr2[right]];
    }
  }
  return closestPair;
}
// console.log("Find the pair closest pair from the sorted array",findThePair([1, 4, 5, 7],[10, 20, 30, 40],32) );
// console.log("Find the pair closest pair from the sorted array",findThePair02([1, 4, 5, 7],[10, 20, 30, 40],32) );

// Problem 50: Find the Triplet with the Closest Sum

function findTripletClosestSum(arr, x) {
  let minVal = Infinity;
  let pair = [];
  let n = arr.length;
  arr.sort((a, b) => a - b);

  for (let i = 0; i < n - 2; i++) {
    let left = i + 1;
    let right = n - 1;
    if (i > 0 && arr[i] == arr[i - 1]) continue;
    while (left < right) {
      let sum = arr[left] + arr[right] + arr[i];
      let diff = Math.abs(x - sum);
      if (diff < minVal) {
        minVal = diff;
        pair = [arr[left], arr[right], arr[i]];
      }

      if (sum < x) {
        left++;
      } else if (sum > x) {
        right--;
      } else {
        return [arr[left], arr[right], arr[i]];
      }
    }
  }

  return pair;
}

// console.log("Find Triplet closest sum", findTripletClosestSum([5, 2, 7, 1, 9],15))
// console.log("Find Triplet closest sum", findTripletClosestSum([-1, 2, 1, -4],1))

// 51. Maximum sum subarray of size K.

function maxSumSubArr(arr, k) {
  let n = arr.length;
  let sum = 0;
  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }

  let maxSum = sum;

  for (let i = k; i < n; i++) {
    sum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, sum);
  }

  return maxSum;
}

// console.log(
//   "Max sum subarray",
//   maxSumSubArr([4, 2, 1, 7, 8, 1, 2, 8, 1, 0], 3),
// );

// 52. Minimum sum subarray of size K.

function minimumSum(arr, k) {
  let n = arr.length;
  let sum = 0;
  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }

  let minSum = sum;

  for (let i = k; i < n; i++) {
    sum += arr[i] - arr[i - k];
    minSum = Math.min(sum, minSum);
  }

  return minSum;
}

// console.log("Minimum sum subarray of size k", minimumSum([4, 2, 1, 7, 8, 1, 2, 8, 1, 0],3));

// 53. Maximum average subarray of size K.

function maxAvgSubArr(arr, k) {
  let n = arr.length;
  let sum = 0;
  let avg = 0;

  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }

  let maxAvg = sum / k;

  for (let i = k; i < n; i++) {
    sum += arr[i] - arr[i - k];
    avg = sum / k;
    maxAvg = Math.max(maxAvg, avg);
  }

  return maxAvg;
}

// console.log("Maximum average of subarray with size of k", maxAvgSubArr([1, 12, -5, -6, 50, 3],4));

// 54. Maximum consecutive ones.

function maxConsOne(arr) {
  let count = 0;
  let maxCount = 0;

  for (const elem of arr) {
    if (elem == 1) {
      count++;
      maxCount = Math.max(maxCount, count);
    } else {
      count = 0;
    }
  }

  return maxCount;
}

// console.log("Max length consecutive ones in the array", maxConsOne([1, 1, 0, 1, 1, 1]));

// 55. Maximum consecutive ones III.

function maxConOneFlip(arr, k) {
  let maxCount = 0;

  let left = 0;
  let zeroCount = 0;
  let n = arr.length;

  for (let right = 0; right < n; right++) {
    if (arr[right] == 0) {
      zeroCount++;
    }
    while (zeroCount > k) {
      if (arr[left] == 0) {
        zeroCount--;
      }
      left++;
    }
    maxCount = Math.max(right - left + 1, maxCount);
  }

  return maxCount;
}

// console.log("Maximum consecutive ones with allowed flip count of k", maxConOneFlip([0, 0, 0, 1],2));
// console.log(
//   "Maximum consecutive ones with allowed flip count of k",
//   maxConOneFlip([1, 0, 1, 1, 0, 1], 1),
// );

//56. Longest subarray with at most K distinct elements.

function longestSubArrWithKdistinct(arr, k) {
  let left = 0;
  let map = new Map();
  let maxCount = 0;

  for (let right = 0; right < arr.length; right++) {
    map.set(arr[right], (map.get(arr[right]) || 0) + 1);

    while (map.size > k) {
      map.set(arr[left], map.get(arr[left]) - 1);
      if (map.get(arr[left]) === 0) {
        map.delete(arr[left]);
      }
      left++;
    }

    maxCount = Math.max(maxCount, right - left + 1);
  }

  return maxCount;
}

// console.log("Longest substring with k distinct element", longestSubArrWithKdistinct([1, 2, 1, 3, 4, 3, 3, 2],3))

// 57. Longest substring without repeating characters (array/string pattern).

function longestSubStrNoRepeatChar(str) {
  let n = str.length;
  let maxLength = 0;

  let arr = str.split("");

  for (let i = 0; i < n; i++) {
    let string = "";
    let count = 0;
    let set = new Set();
    for (let j = i; j < n; j++) {
      if (set.has(arr[j])) {
        break;
      }
      set.add(arr[j]);
      count++;
    }
    maxLength = Math.max(count, maxLength);
  }
  return maxLength;
}

function longestSubStrNoRepeatChar02(str) {
  let left = 0;
  let maxLength = 0;
  let set = new Set();
  let arr = str.split("");
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    while (set.has(arr[i])) {
      set.delete(arr[left]);
      left++;
    }
    set.add(arr[i]);
    maxLength = Math.max(i - left + 1, maxLength);
  }

  return maxLength;
}
// console.log("Substrings for the given string is", longestSubStrNoRepeatChar("abcadef"));
// console.log("Substrings for the given string is", longestSubStrNoRepeatChar02("abcadef"));

// 58. Minimum size subarray sum.

function minSizeSubArray(t, s) {
  let map = new Map();

  for (const elem of s) {
    map.set(elem, (map.get(elem) || 0) + 1);
  }

  let minLength = Infinity;
  let left = 0;
  let remaining = s.length;
  let start = 0;

  for (let right = 0; right < t.length; right++) {
    if (map.has(t[right])) {
      if (map.get(t[right]) > 0) {
        remaining--;
      }
      map.set(t[right], (map.get(t[right]) || 0) - 1);
    }

    while (remaining === 0) {
      let currentLength = right - left + 1;

      if (currentLength < minLength) {
        minLength = currentLength;
        start = left;
      }

      if (map.has(t[left])) {
        map.set(t[left], map.get(t[left]) + 1);

        if (map.get(t[left]) > 0) {
          remaining++;
        }
      }

      left++;
    }

    if (remaining === 0) minLength = Math.min(right - left + 1, minLength);
  }
  console.log(t.slice(start, start + minLength));
  // return minLength;
  return minLength === Infinity ? "" : t.slice(start, start + minLength);
}

// console.log("Min Size of subArray", minSizeSubArray("ADOBCEC", "ABC"));

//59. Subarray product less than K.

function numSubarrayProductLessThanK(nums, k) {
  let n = nums.length;
  let count = 0;

  for (let i = 0; i < n; i++) {
    let res = [];
    let prod = 1;
    for (let j = i; j < n; j++) {
      prod *= nums[j];
      if (prod < k) {
        // res.push(nums[j]);
        // console.log(res);
        count++;
      } else {
        break;
      }
    }
  }
  return count;
}

function numSubarrayProductLessThanK02(nums, k) {
  let left = 0;
  let count = 0;
  let prod = 1;
  let n = nums.length;

  for (let right = 0; right < n; right++) {
    prod *= nums[right];

    while (prod >= k) {
      prod = prod / nums[left];
      left++;
    }

    if (prod < k) {
      count += right - left + 1;
    }
  }

  return count;
}

// console.log("Subarrays of the given array", numSubarrayProductLessThanK([10, 5, 2, 6], 100),);
// console.log("Subarrays of the given array", numSubarrayProductLessThanK02([100, 5, 2, 6], 100),);

// 60. Maximum number of vowels in a substring of size K.

function maxVowels(s, k) {
  let set = new Set(["a", "e", "i", "o", "u"]);
  let count = 0;
  let n = s.length;

  for (let i = 0; i < k; i++) {
    if (set.has(s[i])) {
      count++;
    }
  }
  let maxCount = count;
  for (let i = k; i < n; i++) {
    if (set.has(s[i])) count++;
    if (set.has(s[i - k])) count--;
    maxCount = Math.max(count, maxCount);
  }
  return maxCount;
}

// console.log("max vowels", maxVowels("leetcode",3));
// console.log("max vowels", maxVowels("abciiidef",3));

function printPrimeNumbers(num) {
  let res = [];
  for (let i = 2; i <= num; i++) {
    if (isPrime(i)) {
      res.push(i);
    }
  }
  return res;
}

function isPrime(num) {
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// console.log("print all prime numbers", printPrimeNumbers(29));

// Problem 81: Binary Search (Iterative)

function binarySearchIndex(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;
  let ans = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] == k) {
      ans = mid;
      return ans;
    } else if (arr[mid] < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}

// console.log("Binary search of index", binarySearchIndex([2, 4, 6, 8],2))
// console.log("Binary search of index", binarySearchIndex([1, 3, 5, 7, 9],5))
// console.log("Binary search of index", binarySearchIndex([1, 3, 5,5, 7, 9],5))

//82. Binary search (recursive).

function binarySearchInsert(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;

  while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] == k) {
      return mid;
    } else if (arr[mid] < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return left;
}

// console.log("Binary search of index", binarySearchInsert([1, 3, 5,5, 7, 9],10))

// Problem 83: First and Last Position of Element

function posOfElem(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;
  return [findFirst(arr, k, left, right), findLast(arr, k, left, right)];
}

function findFirst(arr, k, left, right) {
  let ans = -1;
  while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] == k) {
      right = mid - 1;
      ans = mid;
    } else if (arr[mid] < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return ans;
}

function findLast(arr, k, left, right) {
  let ans = -1;
  while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] == k) {
      left = mid + 1;
      ans = mid;
    } else if (arr[mid] < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return ans;
}

// console.log("First and last position of the elem is ", posOfElem([5, 7, 7, 8, 10],8));
// console.log("First and last position of the elem is ", posOfElem([5, 7, 7,8, 8, 10],8));
// console.log("First and last position of the elem is ", posOfElem([5, 7, 7,8, 8, 10],9));

// 84. Count occurrences of an element in a sorted array.

function countOccurance(arr, k) {
  let n = arr.length;
  let map = new Map();

  for (const elem of arr) {
    map.set(elem, (map.get(elem) || 0) + 1);
  }

  if (map.has(k)) return map.get(k);
  return 0;
}

// console.log("Count occurance of the target value", countOccurance([1, 2, 3, 4, 5],6));
// console.log("Count occurance of the target value", countOccurance([1, 2, 3,4, 4, 5],4));

function countOccuranceBinary(arr, k) {
  let firstPosition = findPosElem(arr, k, true);
  let lastPosition = findPosElem(arr, k, false);

  if (firstPosition == -1) return 0;

  return lastPosition - firstPosition + 1;
}

function findPosElem(arr, k, lowerBound) {
  let left = 0;
  let right = arr.length - 1;
  let ans = -1;

  while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] == k) {
      ans = mid;
      if (lowerBound) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else if (arr[mid] < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return ans;
}

// console.log("Count of accurance",countOccuranceBinary([1, 2, 2, 2, 2, 3],2) );
// console.log("Count of accurance",countOccuranceBinary([1, 2, 3],2) );
// console.log("Count of accurance",countOccuranceBinary([1, 2, 3],4) );

// 87. Search in a rotated sorted array.
// [6, 7, 8, 1, 2, 3, 4] 7
function searchElemRotateArr(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;

  while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === k) {
      return mid;
    } else if (arr[left] <= arr[mid]) {
      if (k >= arr[left] && k < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else if (arr[left] > arr[mid]) {
      if (k > arr[mid] && k <= arr[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}

// console.log(
//   "Index of the element in the given array",
//   searchElemRotateArr([6, 7, 8, 1, 2, 3, 4], 7),
// );

// Problem 86: Search in Rotated Sorted Array with Duplicates

function searchElemInRotateArr(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;

  while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);
    if (arr[mid] === k) {
      return true;
    } else if (arr[left] === arr[mid] && arr[mid] === arr[right]) {
      left++;
      right--;
      continue;
    } else if (arr[left] < arr[mid]) {
      if (arr[mid] > k && arr[left] <= k) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (arr[mid] < k && arr[right] >= k) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return false;
}

// console.log(
//   "Search element in rotate arr",
//   searchElemInRotateArr([2, 5, 6, 0, 0, 1, 2], 0),
// );

// find pairs diff

function pairWithGivenSum(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;
  let ans = 0;

  arr.sort((a, b) => a - b);
  console.log(arr);

  while (left < right) {
    // let diff = arr[right] - arr[left];
    let diff = arr[right] + arr[left];

    if (diff == k) {
      if (arr[right] == arr[left]) {
        let count = right - left + 1;
        ans += (count * (count - 1)) / 2;
        return ans;
      }
      let c1 = 1;
      let c2 = 1;

      while (left < right && arr[left] == arr[left + 1]) {
        c1++;
        left++;
      }
      while (left < right && arr[right] == arr[right - 1]) {
        c2++;
        right--;
      }
      ans += c1 * c2;
      left++;
      right--;
    } else if (diff < k) {
      left++;
    } else {
      right--;
    }
  }

  return ans;
}

// console.log("Pair with given differnce", pairWithGivenSum([1, 5, 3, 4, 2],7));

// Pair with given diff

function pairWithGivenDiff(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = 1;
  let ans = 0;
  arr.sort((a, b) => a - b);
  while (right < n) {
    let diff = arr[right] - arr[left];

    if (left == right) {
      right++;
      continue;
    }

    if (diff < k) {
      right++;
    } else if (diff > k) {
      left++;
    } else {
      let leftVal = arr[left];
      let rightVal = arr[right];

      while (left < n && leftVal == arr[left]) {
        left++;
      }
      while (right < n && rightVal == arr[right]) {
        right++;
      }

      ans++;
    }
  }
  return ans;
}

// console.log("Print With Given Difference", pairWithGivenDiff([1, 5, 3, 4, 2],3));
// console.log("Print With Given Difference", pairWithGivenDiff([8, 12, 16, 4, 0, 20],4));
// console.log("Print With Given Difference", pairWithGivenDiff([1, 1, 1, 2, 2],0));

// DSA Get Excel Column Name
function getExcelColName(num) {
  let res = "";

  while (num > 0) {
    let char = (num - 1) % 26;
    res = String.fromCharCode(65 + char) + res;
    num = Math.floor((num - 1) / 26);
  }
  return res;
}

// console.log("Get excel column for the given val", getExcelColName(27));
// console.log("Get excel column for the given val", getExcelColName(29));

// pascal triangle

function pascalTriangle(n) {
  let arr = Array.from({ length: n }, () => Array(n).fill(0));
  // console.log(arr);
  arr[0][0] = 1;
  for (let i = 1; i < n; i++) {
    arr[i][0] = 1;
    for (let j = 1; j < n; j++) {
      arr[i][j] = arr[i - 1][j - 1] + arr[i - 1][j];
    }
    arr[i][i] = 1;
  }
  // console.log(arr);
  return arr;
}

// console.log("Pascal Triangle", pascalTriangle(5));

// print valid paranthesis

function printValidParenthesis(n) {
  solveReactive(n, 0, 0, "");
}

function solveReactive(n, op, cl, str) {
  if (op > n || cl > n || op < cl) return;
  if (str.length == 2 * n) {
    console.log(str);
    return;
  }

  solveReactive(n, op + 1, cl, str + "[");
  solveReactive(n, op, cl + 1, str + "]");
}

// console.log("print valid parenthesis", printValidParenthesis(2));

function pascalTriangel02(n) {
  let arr = [];

  for (let i = 0; i < n; i++) {
    arr[i] = [];
    for (let j = 0; j <= i; j++) {
      if (i == j || j == 0) {
        arr[i][j] = 1;
      } else {
        arr[i][j] = arr[i - 1][j] + arr[i - 1][j - 1];
      }
    }
  }
  return arr;
}
// console.log(pascalTriangel02(3));

// print all the maze paths

function printPath(A, B) {
  // solveMazePath(startRowIndex, startColIndex, DestinationRowIndex, DestinationColumnIndex, initialPathString);
  return solveMazePath(0, 0, A - 1, B - 1, "");
}

function solveMazePath(sr, sc, dr, dc, str) {
  if (sr > dr || sc > dc) {
    return [];
  }

  if (sr === dr && sc === dc) {
    return [str];
  }

  let down = solveMazePath(sr + 1, sc, dr, dc, str + "D");
  let right = solveMazePath(sr, sc + 1, dr, dc, str + "R");

  return [...down, ...right];
}

// console.log("print all paths of maze", printPath(3,3));

// Problem 87: Find Minimum in Rotated Sorted Array

function findMinRotateArr(arr) {
  let left = 0;
  let n = arr.length;
  let right = n - 1;
  while (left < right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] > arr[right]) {
      left = mid + 1;
    } else if (arr[mid] < arr[right]) {
      right = mid;
    }
  }

  return arr[left];
}
// console.log("Find the minimum element in the given rotated array", findMinRotateArr([4, 5, 6, 7, 0, 1, 2]));
// Binary Tree - Pre order traversal

function preOrderTraverse(A) {
  let res = [];
  printPreOrder(A, res);
  return res;
}

function printPreOrder(A, res) {
  if (A == null) return;
  res.push(A.data);
  printPreOrder(A.left);
  printPreOrder(A.right);
}

// Binary Tree - Post order traversal

function postOrderTraverse(A) {
  let res = [];
  printPostOrder(A, res);
  return res;
}

function printPostOrder(A, res) {
  if (A == null) return;
  printPostOrder(A.left);
  printPostOrder(A.right);
  res.push(A.data);
}

// Binary Tree - In order traversal

function inOrderTraversal(A) {
  let res = [];
  printInorderTraversal(A, res);
  return res;
}

function printInorderTraversal(A, res) {
  if (A == null) return;
  printInorderTraversal(A.left);
  res.push(A.data);
  printInorderTraversal(A.right);
}

// Binary Tree - level order

function levelOrder(A) {
  let queue = [A];
  let result = [];
  let front = 0;

  while (front < queue.length) {
    let level = [];
    let size = queue.length - front;

    for (let i = 0; i < size; i++) {
      let node = queue[front++];
      level.push(node.data);
      if (node.left !== null) {
        queue.add(node.left);
      }
      if (node.right !== null) {
        queue.add(node.right);
      }
      result.push(level);
    }

    return result;
  }
}

function printRightView(A) {
  let queue = [A];
  let result = [];
  let front = 0;

  while (front < queue.length) {
    let size = queue.size - front;

    for (let i = 0; i < size; i++) {
      let node = queue[front++];
      if (i == size - 1) {
        result.push(node.data);
      }

      if (node.left !== null) {
        queue.push(node.left);
      }

      if (node.right !== null) {
        queue.push(node.right);
      }
    }
    return result;
  }
}

function printLeftView(A) {
  let queue = [A];
  let result = [];
  let front = 0;

  while (front < queue.length) {
    let size = queue.length - front;

    for (let i = 0; i < size; i++) {
      let node = queue[front++];
      if (i == 0) {
        result.push(node.data);
      }
      if (node.left !== null) {
        queue.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
      }
    }
  }
  return result;
}

// Binary Tree - Node Deletion

function nodeDeletion(node, key) {
  if (node == null) return;

  if (node.data === key) {
    // leaf element
    if (node.left == null && node.right == null) {
      return null;
    } else if (node.left == null) {
      // node with single right node
      return node.right;
    } else if (node.right == null) {
      // node with single left node
      return node.left;
    } else {
      // node with right-left node
      let temp = node.left;

      while (temp.right !== null) {
        temp = temp.right;
      }

      node.data = temp.data;
      node.left = nodeDeletion(node.left, temp.data);
      return node;
    }
  } else if (node.data > key) {
    node.left = nodeDeletion(node.left, key);
  } else {
    node.right = nodeDeletion(node.right, key);
  }
  return node;
}

// Binary Tree - Key Search

function searchKey(root, k) {
  let temp = root;

  if (root == null) return false;

  while (temp !== null) {
    if (temp.data == k) {
      return true;
    } else if (temp.data > k) {
      temp = temp.left;
    } else {
      temp = temp.right;
    }
  }
  return false;
}

// construct BST from sorted Array

function constructBST(arr) {
  return printBST(arr, 0, arr.length - 1);
}

function printBST(arr, low, high) {
  if (low > high) return null;
  let mid = low + Math.floor((high - low) / 2);

  let newNd = new Node(arr[mid]);

  newNd.left = printBST(arr, low, mid - 1);
  newNd.right = printBST(arr, mid + 1, high);
  return newNd;
}

// Check for BST with One Child
function checkBSTWithOneChild(A) {
  let n = A.length;

  for (let i = 0; i < n - 1; i++) {
    let next = A[i + 1] - A[i];
    let last = A[n - 1] - A[i];

    if (next * last <= 0) {
      return "NO";
    }
  }

  return "YES";
}

// Problem 88: Find Minimum in Rotated Sorted Array with Duplicates

function minRotateArrWithDuplicate(arr) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;

  while (left < right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] > arr[right]) {
      left = mid + 1;
    } else if (arr[mid] < arr[right]) {
      right = mid;
    } else {
      right--;
    }
  }
  return arr[left];
}

// console.log("Find Minimum in the sorted rotated array with duplicates", minRotateArrWithDuplicate([2, 2, 2, 0, 1]));
// console.log("Find Minimum in the sorted rotated array with duplicates", minRotateArrWithDuplicate([3, 3, 1, 3]));

// 89. Find the number of rotations in a sorted array.

function findTheCountOfRotations(arr) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;

  while (left < right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] > arr[right]) {
      left = mid + 1;
    } else if (arr[mid] < arr[right]) {
      right = mid;
    }
  }

  return left;
}

// console.log("Count of rotation in the sorted array", findTheCountOfRotations([4, 5, 6, 7, 0, 1, 2]));
// console.log("Count of rotation in the sorted array", findTheCountOfRotations([1, 2, 3, 4, 5]));

// 90. Find a single element in a sorted array.

function findSingleElem(arr) {
  let res = arr[0];

  let n = arr.length;

  for (let i = 1; i < n; i++) {
    res ^= arr[i];
  }

  return res;
}

function findSingleElem02(arr) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;

  while (left < right) {
    let mid = left + Math.floor((right - left) / 2);
    mid = mid - (mid % 2);

    if (arr[mid] == arr[mid + 1]) {
      left = mid + 2;
    } else if (arr[mid] !== arr[mid + 1]) {
      right = mid;
    }
  }
  return arr[left];
}
// console.log("Find Single Element", findSingleElem([1, 1, 2, 2, 3]));
// console.log("Find Single Element", findSingleElem02([1, 1, 2, 2, 3]));

function findKthMinEleminBST(A, B) {
  let ans = -1;
  let index = 1;

  function inOrder(A) {
    if (A == null || ans !== -1) return;

    inOrder(A.left);

    if (B === index) {
      ans = A.data;
      index++;
      return;
    } else {
      index++;
    }

    inOrder(A.right);
  }

  inOrder(A);

  return ans;
}

// path sum

function hasPathSum(A, B) {
  if (A == null) return 0;

  if (A.left == null && A.right == null) {
    return A.data == B ? 1 : 0;
  }

  let remaining = A.data - B;

  let left = hasPathSum(A.left, remaining);
  let right = hasPathSum(A.right, remaining);

  return left || right ? 1 : 0;
}

// 92. Search in a nearly sorted array.

function findElemInNearlySortedArr(arr, k) {
  let n = arr.length;
  let left = 0;
  let right = n - 1;

  while (left < right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] == k) {
      return mid;
    } else if (arr[mid - 1] == k) {
      return mid - 1;
    } else if (arr[mid + 1] == k) {
      return mid + 1;
    } else if (arr[mid] > k) {
      right = mid - 2;
    } else {
      left = mid + 2;
    }
  }
}

// console.log(
//   "find the element in the nearly sorted array",
//   findElemInNearlySortedArr([10, 3, 40, 20, 50, 80, 70], 40),
// );

// nested recursive structure of comment part

function createCmtArr(arr) {
  let res = [];
  let mapArr = new Map();

  for (const elem of arr) {
    mapArr.set(elem.id, { ...elem, replies: [] });
  }

  for (const elem of arr) {
    let currElem = mapArr.get(elem.id);

    if (currElem.parentId == null) {
      res.push(currElem);
    } else {
      let parentElem = mapArr.get(currElem.parentId);
      if (parentElem) {
        parentElem.replies.push(currElem);
      }
    }
  }

  return res;
}

const comments = [
  {
    id: "c1",
    parentId: null,
    user: {
      id: "u1",
      name: "John",
    },
    text: "This is a great post!",
    likesCount: 10,
    createdAt: "2026-12-26T10:00:00Z",
  },
  {
    id: "c2",
    parentId: "c1",
    user: {
      id: "u2",
      name: "Mike",
    },
    text: "Absolutely agree!",
    likesCount: 5,
    createdAt: "2026-12-26T10:05:00Z",
  },
  {
    id: "c3",
    parentId: "c1",
    user: {
      id: "u3",
      name: "Sarah",
    },
    text: "Thanks for sharing!",
    likesCount: 3,
    createdAt: "2026-12-26T10:10:00Z",
  },
  {
    id: "c4",
    parentId: "c2",
    user: {
      id: "u4",
      name: "David",
    },
    text: "I agree with Mike.",
    likesCount: 2,
    createdAt: "2026-12-26T10:15:00Z",
  },
  {
    id: "c5",
    parentId: null,
    user: {
      id: "u5",
      name: "Alex",
    },
    text: "Interesting discussion!",
    likesCount: 7,
    createdAt: "2026-12-26T10:20:00Z",
  },
];

// console.log(
//   "Nested Parent Child Relationship",
//   JSON.stringify(createCmtArr(comments)),
// );



// two sum practice

function twoSum(arr,k){
  let n = arr.length;

  let res = [];
  for(let i = 0; i < n; i++){
    let sum = 0;
    // for(let j = i+1; j < n; j++){
    for(let j = 0; j < n; j++){
      // if(i == j) continue;
      // sum = arr[i] + arr[j];
      // if(sum == k){
      //   res.push([arr[i], arr[j]]);
      // }
      // console.log(arr[i], arr[j]);

     }
  }

  return res;
}

// console.log("Two sum :: brute force approach", twoSum([2,7,11,15,3],9));

function twoSumSortedArr(arr,k){
  let n = arr.length;
  let left = 0;
  let right = n - 1;
  let sum = 0;

  while(left < right){
      sum = arr[left] + arr[right];
      if(sum == k){
        return [left, right];
      }else if(sum < k){
        left++;
      }else if(sum > k){
        right--;
      }
  }
}

// console.log("Two sum :: brute force approach", twoSumSortedArr([2,7,11,15],9));


// 93. Find the square root of a number using binary search.

function sqrRoot(n){
  if(n == 1) return 1;
  if(n == 0) return 0;
  let left = 0;
  // let right = n;

  // optimizing the boundary
  // let right = n <= 1 ? 1 : Math.floor(n/2);
  let right = Math.max(1, Math.floor(n/2));
  let ans = 0;
  while(left <= right){
    let mid = left + Math.floor((right - left) / 2);

    if(mid * mid < n){
      left = mid + 1
      ans = mid;
    }else if(mid * mid > n){
      right = mid - 1;
    }else{
      return mid
    }

  }
  return ans;
}

// console.log("find the sqr root of given number", sqrRoot(25));
// console.log("find the sqr root of given number", sqrRoot(30));
// console.log("find the sqr root of given number", sqrRoot(36));
// console.log("find the sqr root of given number", sqrRoot(1));
// console.log("find the sqr root of given number", sqrRoot(0));
// console.log("find the sqr root of given number", sqrRoot(16));


// 94. Allocate minimum number of pages.

// brute force approah

function canAllocate(arr, m, maxPages){
  // let idx = 0;
  let sum = 0;
  let ans = 1;
  
  for(const elem of arr){
    if(sum +elem  <= maxPages){
      sum+= elem;
      // ans = Math.max(ans,sum);
    }else{
      sum = elem;
      ans++;
    }
  }
  return ans <= m ? true : false;
}

function minimumNumPages(arr,m){
  if (m > arr.length) return -1;
  let min  = Math.max(...arr);
  let max = arr.reduce((a,b) => a+b, 0);

  for(let i = min; i <=max ; i++){
    if(canAllocate(arr,m,i)){
      return i;
    }
  }

  return -1;
}

// console.log("Allocate minimum number of pages :: Brute Force", canAllocate([12, 34, 67, 90],2,113));
console.log("Allocate minimum number of pages :: Brute Force", minimumNumPages([12, 34, 67, 90],2));