const arr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [
    [10, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ],
];

console.table(arr);
console.log(arr[2][1]);
console.log(arr[3][0][0]);
