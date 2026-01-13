function validateForm() {

    var name = document.getElementById("studentName").value;
    var email = document.getElementById("studentEmail").value;
    var phone = document.getElementById("studentPhone").value;
    var grades = document.getElementById("studentGrades").value;
    var dept = document.getElementById("studentDept").value;

    
    if (name == "" || email == "" || phone == "" || grades == "" || dept == "") {
        alert("Error: All fields must be filled out!");
        return;
    }

    
    if (name.length < 6) {
        alert("Error: Name must be at least 6 characters long.");
        return;
    }

    
    if (phone.length < 9) {
        alert("Error: Telephone number must be at least 9 digits.");
        return;
    }


    alert("Form submitted successfully for " + name + "!");
}