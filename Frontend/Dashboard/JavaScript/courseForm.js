document.getElementById("courseform").addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
        const imageInput = document.querySelector("#image");

        if (!imageInput.files.length) {
            alert("Please select an image");
            return;
        }

        const formData = new FormData();

        formData.append("image", imageInput.files[0]);
        formData.append("name", document.querySelector("#name").value);
        formData.append("totalFee", document.querySelector("#totalFee").value);
        formData.append("discountedFee", document.querySelector("#discountedFee").value);
        formData.append("description", document.querySelector("#description").value);
        formData.append("courseDuration", document.querySelector("#courseDuration").value);


        const response = await fetch("http://localhost:3000/api/course/create", {
            method: "POST",
            body: formData
        });

        const result = await response.json();
     

        if (response.ok) {
            alert("Course created successfully!");
            document.getElementById("courseform").reset();
        } else {
            alert(result.message || "Error creating course");
        }

    } catch (error) {
        console.log("Error:", error);
        alert("Something went wrong while submitting form");
    }
});

