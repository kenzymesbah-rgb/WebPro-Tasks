const feedback =document.getElementById("feedback-message");
const inputValue = document.getElementById("username");
const btn =document.getElementById("Btn");
let pattern = /^[a-zA-Z0-9]+$/;

function validation(){
    if(inputValue.value.trim() === ""){
        btn.disabled = true;
        feedback.innerHTML = "Username is required.";
        feedback.classList.add("error");
        feedback.classList.remove("success");
    }
    else if( inputValue.value.length < 5 ){
        feedback.innerHTML = "Username must be at least 5 characters.";
        feedback.classList.add("error");
        feedback.classList.remove("sucess");
        btn.disabled = true;
    }

    else if( !pattern.test( inputValue.value)){
        feedback.innerHTML ="Username can only contain letters and numbers.";
        feedback.classList.add("error");
        feedback.classList.remove("sucess");
        btn.disabled = true;   
    }

    else{
        feedback.innerHTML = "Username is valid!";
        feedback.classList.add("sucess");
        feedback.classList.remove("error");
        btn.disabled = false;
    }
};
inputValue.addEventListener('input',validation);
