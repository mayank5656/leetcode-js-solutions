let nums = [8, 5, 4, 2]
let target = 9

function twoadd(nums, target) {
    let i ;
    for(i=0; i < nums.length; i++) {
    let p_res;
    let Index1 =nums.indexOf(nums[i]);
    let b  = target - nums[i];    
    for (let index = Index1+1; index < nums.length; index++) {
        if (b == nums[index]) { 
            p_res = true
        }
    }
    if(p_res == true) {
        let final; 
       
        if (nums.indexOf(b) == nums.indexOf(nums[i])){
            final = nums.indexOf(b, nums.indexOf(b)+1) 
        }
        else {
            final = nums.indexOf(b);
        }
        
        let ResArr =  [nums.indexOf(nums[i]), final];
        return ResArr;
    }
}
}

let abc = twoadd(nums, target)
console.log(abc);

    