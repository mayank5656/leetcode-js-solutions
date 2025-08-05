function isPalindrome(num){
    if(num < 0)
        return false;
    let temp = num;
    let rev = 0;

    while(num > 0){

        let last =  num % 10;
        rev = rev * 10 + last;
        num = Math.floor (num / 10);
    }
    return temp === rev;
}

console.log(isPalindrome(121));    
console.log(isPalindrome(-121)); 