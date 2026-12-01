function secondSmallest(numbers: number[]): number | undefined {
  const unique = [...new Set(numbers)];
  unique.sort((a, b) => a - b);

  return unique[1];
}

console.log(secondSmallest([10, 5, 20, 3, 8]));
// 5





// function mergeArrays(arr1: number[], arr2: number[]): number[] {
//   return [...new Set([...arr1, ...arr2])];
// }

// console.log(mergeArrays([1, 2, 3], [3, 4, 5]));
// // [1, 2, 3, 4, 5]





// function isLeapYear(year: number): boolean {
//   return (
//     (year % 4 === 0 && year % 100 !== 0) ||
//     year % 400 === 0
//   );
// }

// console.log(isLeapYear(2024));
// // true





// function countFrequency(numbers: number[]): Record<number, number> {
//   const frequency: Record<number, number> = {};

//   for (const num of numbers) {
//     frequency[num] = (frequency[num] || 0) + 1;
//   }

//   return frequency;
// }

// console.log(countFrequency([1, 2, 2, 3, 1, 2]));
// // { '1': 2, '2': 3, '3': 1 }




// function capitalizeWords(str: string): string {
//   return str
//     .split(" ")
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }

// console.log(capitalizeWords("hello typescript world"));
// // Hello Typescript World