



let id; 
window.addEventListener("load", async () => {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    try {

        const response = await fetch(`http://localhost:3000/api/course/single/${id}`);

        const result = await response.json();

  

        document.querySelector("#name").value = result.data.name;

        document.querySelector("#totalFee").value = result.data.totalFee;

        document.querySelector("#discountedFee").value = result.data.discountedFee;

        document.querySelector("#description").value = result.data.description;

        document.querySelector("#courseDuration").value = result.data.courseDuration;

        document.querySelector("#preview").src = result.data.image;

    } catch (error) {

        console.log(error);

    }

});

document.querySelector("#courseform").addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const formData = new FormData();

        formData.append("name", document.querySelector("#name").value);
        formData.append("totalFee", document.querySelector("#totalFee").value);
        formData.append("discountedFee", document.querySelector("#discountedFee").value);
        formData.append("description", document.querySelector("#description").value);
        formData.append("courseDuration", document.querySelector("#courseDuration").value);

        const imageFile = document.querySelector("#image").files[0];

        if (imageFile) {
            formData.append("image", imageFile);
        }

        const response = await fetch(`http://localhost:3000/api/course/update/${id}`, {
            method: "PUT",
            body: formData
        });

        const result = await response.json();


        alert("Course Updated Successfully");
        window.location.href = "../HTML/index.html";

    } catch (error) {
        console.log(error);
    }

});