document.getElementById("blogForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("image", document.querySelector("#image").files[0]); // IMPORTANT
    formData.append("title", document.querySelector("#title").value);
    formData.append("description", document.querySelector("#description").value);

    try {
        const response = await fetch("http://localhost:3000/api/blogs/create", {
            method: "POST",
            body: formData 
        });

        const result = await response.json();
        console.log(result);

        if (response.ok) {
            alert("Blog Created Successfully!");
            document.getElementById("blogForm").reset();
        } else {
            alert(result.message || "Error creating blog");
        }

    } catch (error) {
        console.log("Error:", error);
    }
});