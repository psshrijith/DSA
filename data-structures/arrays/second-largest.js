const array = [10, 10, 5];

function secondLargest() {
  let largest = -Infinity;
  let secondL = -Infinity;

  for (let i = 0; i < array.length; i++) {
    if (array[i] > largest) {
       secondL = largest;
      largest = array[i];
    }
    else if(array[i] > secondL && array[i] !== largest){
        secondL = array[i];
    }
  }
  return secondL;
}

console.log(secondLargest());
