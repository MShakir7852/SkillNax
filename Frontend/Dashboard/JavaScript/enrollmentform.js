const EnrollmentForm = document.querySelector("#submitbtn");

EnrollmentForm.addEventListener("click", async (e) => {
    e.preventDefault();

    // Get form values
    const fullname = document.getElementById("fullname").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const gender = document.getElementById("gender").value;
    const course = document.getElementById("course").value;
    const payment = document.getElementById("payment").value;
    const message = document.getElementById("message").value;
    const formData = {
        fullname,
        phone,
        email,
        gender,
        course,
        payment,
        message
    };

    // console.log(formData)
    try {

        const response = await fetch("http://localhost:3000/api/enroll/Enrollment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if(response.ok){

            alert(result.message);

            EnrollmentForm.reset();

        }else{
            alert(result.message);
        }

    } catch (error) {

        console.log(error);
        alert("Something went wrong");

    }

});


