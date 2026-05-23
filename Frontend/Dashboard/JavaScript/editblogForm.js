let id;

const BASE_URL = "http://localhost:3000/api/blogs";

// LOAD BLOG
window.addEventListener("load", async () => {

    const params = new URLSearchParams(window.location.search);
    id = params.get("id");

    if (!id) {
        alert("Blog ID missing in URL");
        return;
    }

    try {

        const response = await fetch(`${BASE_URL}/single/${id}`);
        const result = await response.json();

        console.log(result);

        document.querySelector("#imagePreview").src = result.data.image;
        document.querySelector("#title").value = result.data.title;
        document.querySelector("#description").value = result.data.description;

    } catch (error) {
        console.log(error);
    }

});


// UPDATE BLOG
document.querySelector("#blogForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const formData = new FormData();

        formData.append("title", document.querySelector("#title").value);
        formData.append("description", document.querySelector("#description").value);

        const imageFile = document.querySelector("#image").files[0];

        if (imageFile) {
            formData.append("image", imageFile);
        }

        const response = await fetch(`${BASE_URL}/update/${id}`, {
            method: "PUT",
            body: formData
        });

        const result = await response.json();

        // console.log(result);

        alert("Blog Updated Successfully");
        window.location.href = "../HTML/blogs.html";

    } catch (error) {
        console.log(error);
    }

});