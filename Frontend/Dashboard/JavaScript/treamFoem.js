



document.getElementById("teamForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    try {


        const formData = new FormData();

        formData.append("image",document.querySelector("#image").files[0]);
        formData.append("name", document.querySelector("#name").value);
        formData.append("description", document.querySelector("#description").value);
        formData.append("phone", document.querySelector("#phone").value);
        formData.append("email", document.querySelector("#email").value);



        const response = await fetch("http://localhost:3000/api/team/create", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        // console.log(result);

        if (response.ok) {

            alert("Team member added successfully!");

            document.getElementById("teamForm").reset();

        } else {

            alert(result.message || "Something went wrong");

        }

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

});
