function secondSmallest(numbers: number[]): number | undefined {
  const unique = [...new Set(numbers)];
  unique.sort((a, b) => a - b);

  return unique[1];
}

console.log(secondSmallest([10, 5, 20, 3, 8]));
// 5