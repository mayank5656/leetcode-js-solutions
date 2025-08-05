function removeElement(nums, val) {
    for (let index = 0; index < nums.length; index++) {
        if (nums[index] === val) {
            nums.splice(index, 1); 
            index--; 
        }
    }
    return nums.length; 
}

let nums = [0, 1, 2, 2, 3, 0, 4, 2];
let val = 2;

let result = removeElement(nums, val);
console.log(nums);
console.log(result);
