function login() {

    // Get username and password input values
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let status;

    // Conditional Statements (If, Else If, Else)
    if (user == "" || pass == "") {
        status = "none";
    }
    else if (user == "admin" && pass == "12345") {
        status = "ok";
    }
    else {
        status = "fail";
    }

    // Pop-ups
    // The switch statement evaluates the value of status only after the conditional statements have already set it as a result.
    switch (status) {

        case "ok":  
        // window.alert welcomes the user if the correct username and password are entered
            window.alert("Welcome " + user + "!");
            break;

        case "fail":
        // window.alert displays an error message for incorrect credentials
            window.alert("Incorrect username and/or password");
            break;

        case "none":
        // window.alert prompts the user to fill in missing fields
            window.alert("Please fill in all fields");
            break;
    }
}