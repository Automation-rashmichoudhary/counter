let plusBtn = document.querySelector(".incr");
let counter = document.querySelector("h2");
let minusBtn = document.querySelector(".decr");
let input = document.querySelector("input");
let resetBtn = document.querySelector(".reset");
let incrDecrBy = 1;




input.addEventListener("change",function(){
    //incrDecrBy = parseInt(input.value);
    let value = input.value;
    if(value==""){
        incrDecrBy = 1;
        return;
    }
    incrDecrBy = parseInt(value);
    if(incrDecrBy<=0){
        incrDecrBy = 1;
        alert("Please enter a Positive number");
    }
})



plusBtn.addEventListener("click",function(){
    let value = parseInt(counter.innerText);
    value=value + incrDecrBy;
    counter.innerText=value;
})

minusBtn.addEventListener("click", ()=>{
    let value = parseInt(counter.innerText);
    value = value - incrDecrBy;
    if(value<0){
        return;
    }
    counter.innerText=value;
})

 resetBtn.addEventListener("click",()=>{
counter.innerText = 0;
input.value = "";
incrDecrBy = 1;

});