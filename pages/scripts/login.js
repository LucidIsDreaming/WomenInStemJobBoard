
//validation for admin login page
document.getElementById("log-in").onsubmit = () => {
    let isValid = true;
    clearErrors();

    let user = document.getElementById("username").value.trim();
    // check if username is empty
    if (user === "") {
        // display an error message
        document.getElementById("err-user").style.display = "block";
        isValid = false;
    }

    let password = document.getElementById("password").value.trim();
    // check if password is empty
    if (password === "") {
        // return an  error message
        document.getElementById("err-password").style.display = "block";
        isValid = false;
    }
    // prevent form submission if the validation fails
    return isValid;
};
// function to hide all previous errors 
function clearErrors() {
    let errors = document.getElementsByClassName("err");
    for (let i = 0; i < errors.length; i++) {
        errors[i].style.display = "none";
    }
}

