document.getElementById("signupForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const password = document.querySelector("#password").value;
        const confirm_password= document.querySelector("#confirm_password").value;

        if(password !== confirm_password){

            alert("Passwords do not match");
            return;

        }

        const data = {
            name: document.querySelector("#name").value,
            email: document.querySelector("#email").value,
            phone: document.querySelector("#phone").value,
            password: password,
           confirm_password: confirm_password
        };

        console.log(data);

        const response = await fetch("http://localhost:3000/api/auth/user/Signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        console.log(result);

        if(response.ok){

            alert("Signup Successful");

            document.getElementById("signupForm").reset();

            window.location.href = "login.html";

        }else{

            alert(result.message || "Signup Failed");

        }

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

});