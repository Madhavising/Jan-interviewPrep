let arr = [10, 20, 30, 40];

function removeFirst(arr){
    for (let i=0; i < arr.length; i++){
        arr[i] = arr[i+1]
    }
    return arr
}

console.log(removeFirst(arr))