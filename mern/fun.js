function balcheck(amount){
    let bal = amount;
    if(bal >= 1000){
        return " payment succesfull"
    }
    else if (bal > 1){
        return "insufficent bank balance"
    }
    return "need amount"
}

balcheck(500)
balcheck(1500)
console.log(balcheck(100))


let array = [1,2,3,4,5];
console.log(array);
console.log(array[2]);
console.log(array.length);
console.log(array[array.length-1]);

array.push(6)
console.log(array)
array.pop()
console.log(array)
array.shift() 
console.log(array)
array.unshift("a") 
console.log(array)
array.splice(1,3,"b","c","d") 
console.log(array)
console.log(array.slice(1,3)) 