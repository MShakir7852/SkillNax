document.getElementById("loginForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const data = {
            email: document.querySelector("#loginEmail").value,
            password: document.querySelector("#loginPassword").value
        };

        console.log(data);

        const response = await fetch("http://localhost:3000/api/auth/user/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();


        if (response.ok) {

            alert("Login Successful");
           if (result.user.role.toLowerCase() === "admin") {

                localStorage.setItem("adminData", JSON.stringify(result.user));
                alert("Admin Login Successful");
                window.location.href =
                    "http://localhost:5500/Frontend/Dashboard/HTML/index.html";

            } else {
                localStorage.setItem("userData", JSON.stringify(result.user));
                alert("User Login Successful");
                window.location.href =
                    "http://localhost:5500/Frontend/HTML/index.html";
            }

        }
    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

});