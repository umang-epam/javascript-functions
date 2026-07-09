function repeat (n ,callback){
    for (let i = 0; i < n; i++){
        callback(i);
    };

}
repeat(5, function(i){
    console.log(i);
});