function takeValue(){
    let inputValue =document.getElementById("northInput").value;
    document.getElementById("north").textContent = inputValue;

    let inputValue1 =document.getElementById("southInput").value;
    document.getElementById("south").textContent = inputValue1;

    let inputValue2 =document.getElementById("eastInput").value;
    document.getElementById("east").textContent = inputValue2;

    let inputValue3 =document.getElementById("westInput").value;
    document.getElementById("west").textContent = inputValue3;
}

function restartGame(){
    document.getElementById("northInput").value = "";
    document.getElementById("southInput").value = "";
    document.getElementById("eastInput").value = "";
    document.getElementById("westInput").value = "";

    document.getElementById("north").textContent = "";
    document.getElementById("south").textContent = "";
    document.getElementById("east").textContent = "";
    document.getElementById("west").textContent = "";

    document.getElementById("northInput").disabled = false;
    document.getElementById("southInput").disabled = false;
    document.getElementById("eastInput").disabled = false;
    document.getElementById("westInput").disabled = false;
    document.getElementById("update").disabled = false;
}

const updateButton = document.getElementById("update");
function Update(){ 
    takeValue();
    updateButton.disabled = true;
    document.getElementById("northInput").disabled = true;
    document.getElementById("southInput").disabled = true;
    document.getElementById("eastInput").disabled = true;
    document.getElementById("westInput").disabled = true;
}    
updateButton.addEventListener("click", Update);

const restartButton = document.getElementById("restart");
restartButton.addEventListener("click", restartGame);

const swapButton0 = document.getElementById("lSwap");
const swapButton1 = document.getElementById("mSwap");
const swapButton2 = document.getElementById("rSwap");
let topValue = document.getElementById("north");
let bottomValue = document.getElementById("south");
let leftValue = document.getElementById("west");
let rightValue = document.getElementById("east");

swapButton0.addEventListener("click", () => {
    let temp = topValue.textContent;
    topValue.textContent = leftValue.textContent;
    leftValue.textContent = temp;

});
swapButton1.addEventListener("click", () => {
    let temp = leftValue.textContent;
    leftValue.textContent = rightValue.textContent;
    rightValue.textContent = temp;
});
swapButton2.addEventListener("click", () => {
    let temp = bottomValue.textContent;
    bottomValue.textContent = rightValue.textContent;
    rightValue.textContent = temp;
});
