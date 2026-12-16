let arr = [2, 7, 11, 15];
let target = 9;

function findSum(arr, target){
    let map = {}
    for(let i=0; i<arr.length; i++){
        let difference = target - arr[i]

    if(map[difference] !== undefined){
        return [map[difference], i]
    }

    map[arr[i]] = i
    }

    return null
}

console.log(findSum(arr, target))