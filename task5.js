function stats(arr){
    let sum = 0;
    for (let i = 0; i < arr.length; i++) sum+=arr[i];

    const count = arr.length;
    const avg = sum / count;
    return {
        sum: sum,
        count: count,
        avg: avg
    };
}

const res = stats([2,4,6]);
console.log(res);