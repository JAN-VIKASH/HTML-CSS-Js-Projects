//getting the elements from HMTL to js 
const buttonsE1 = document.querySelectorAll("button");
const inputFeildE1 = document.getElementById("result");


for(let i=0 ; i<buttonsE1.length;i++){
    buttonsE1[i].addEventListener("click",()=>{
        const buttonValue = buttonsE1[i].textContent;
        if(buttonValue == "Clear"){
            clearResult()
        }else if( buttonValue == "="){
            calculateResult();
        }else if(buttonValue == "x"){
            calculateDelete();
        }else{
            appendValue(buttonValue);
        }
    })
}

function calculateDelete(){
    inputFeildE1.value = inputFeildE1.value.slice(0, -1);
    /*Original string: "6789876"
     Index: 0='6', 1='7', 2='8', 3='9', 4='8', 5='7', 6='6'
     .slice(0, -1) ante index 0 nundi index 6-1 = 5 varaku cut cheyyadam
     Result = "678987" */
}



function clearResult(){
    inputFeildE1.value = "";
    //removes all
}

function calculateResult(){
    inputFeildE1.value = eval(inputFeildE1.value);
    //eval is function which performs operations
}

function appendValue(buttonValue){
    inputFeildE1.value += buttonValue;
    //if one is clicked the number or operator will be appended to existing number 
}