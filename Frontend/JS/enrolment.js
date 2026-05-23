const form = document.querySelector("#submitbtn");
// console.log(form)
form.addEventListener("click", async (e) => {

    e.preventDefault();

    // Get values from input fields
    const fullname = document.getElementById("fullname").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const gender = document.getElementById("gender").value;
    const course = document.getElementById("course").value;
    const payment = document.getElementById("payment").value;
    const message = document.getElementById("message").value;

    // console.log(fullname);

    // Create object
    const formData = {
        fullname,
        phone,
        email,
        gender,
        course,
        payment,
        message
    };
// console.log(formData);
    try {

        const response = await fetch("http://localhost:3000/api/enroll/Enrollment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        console.log(result);

        alert(result.message);

    } catch (error) {
        console.log(error);
    }

});


const deleteEnrollment = async (id) => {

    const confirmDelete = confirm("Are you sure you want to delete this enrollment?");

    if(!confirmDelete) return;

    try {

        const response = await fetch(`http://localhost:3000/api/enroll/deleteEnrollment/id${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if(response.ok){

            alert(result.message);

            // Reload table data
            loadEnrollments();

        }else{
            alert(result.message);
        }

    } catch (error) {

        console.log(error);
        alert("Something went wrong");

    }

};