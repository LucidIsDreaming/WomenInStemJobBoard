//validation for  job posting form 

document.getElementById("job-form").onsubmit = () => {

    let isValid = true;
    clearErrors();

    //validation for job title
    let job_title = document.getElementById("job-title").value.trim();
    // check if field is empty
    if (job_title === "") {
        // return error message
        document.getElementById("err-job-title").style.display = "block";
        isValid = false;
    }
    // validation for company name
    let comapny_name = document.getElementById("company-name").value.trim();
    // check if field is empty
    if (comapny_name === "") {
        // return error
        document.getElementById("err-company-name").style.display = "block";
        isValid = false;

    }
    // validation for employment type area 
    let methodSelected = false;
    let methodButtons = document.getElementsByName("internMethod");
    for (let i=0; i<methodButtons.length; i++){
        if(methodButtons[i].checked){
            methodSelected = true;
        }
    }

    if (!methodSelected) {
     document.getElementById("err-job-type").style.display = "block";
    isValid = false;
    } else{
        document.getElementById("err-job-type").style.display = "none";
    }
    

    // validation for trade area 
    let program = document.getElementById("trade-area").value;
    // check if field is empty
    if (program == "none") {
        // return error
        document.getElementById("err-trade-area").style.display = "block";
        isValid = false;
    }
    // validation for location 
    let job_location = document.getElementById("location").value.trim();
    // check if field is empty
    if (job_location === "") {
        // returrn error message
        document.getElementById("err-location").style.display = "block";
        isValid = false;
    }


    // expiration date validation
    let exp_date = document.getElementById("exp-date").value.trim();
    // check if field is empty
    if (exp_date === "") {
        // return error
        document.getElementById("err-exp").style.display = "block";
        isValid = false;
    }

    // url validation
    let url = document.getElementById("app-url").value.trim();
    // check if field is empty or if the link is valid
    if (url === "" || !url.startsWith("https://")) {
        // return error
        document.getElementById("err-app-url").style.display = "block";
        isValid = false;
    }
    //submit the form if everything is valid
    return isValid;


};


// function to clear previous errors
function clearErrors() {
    let errors = document.getElementsByClassName("err");
    for (let i = 0; i < errors.length; i++) {
        errors[i].style.display = "none";
    }
}

