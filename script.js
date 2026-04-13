console.log("script started");

function processForm(event) {
    console.log("clicked");
    event.preventDeflaut(); // Prevents page from reloading

    let fNameInput = document.getElementById("firstname")
    console.log(fNameInput.value);
    let dateInput = document.getElementById("Birthdate")
}

