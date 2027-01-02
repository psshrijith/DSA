const array = [1, 3, 4, 2];
const target = 6;

function twoSum(array, target) {
  for (let i = 0; i < array.length; i++) {
    for (let j = 1; j < array.length; j++) {
      if (target - array[i] === array[j] && j != i) {
        return { i, j };
      }
    }
  }
  return {};
}

console.log(twoSum(array, target));

function twoSumO(array, target) {
  const map = new Map();
  for (let i = 0; i < array.length; i++) {
    if (map.has(target - array[i])) {
      const j = map.get(target - array[i]);
      console.log('j: ',j);
      console.log('k: ',i);
    }
    map.set(array[i], i);
  }
}

twoSumO(array, target)
