function outer(){
    const message = "Hello, World!";
    function inner(){
        console.log(message);
    }

    inner();

}
outer();

try{
    console.log(message);
}catch(e){
    console.log(e);
}