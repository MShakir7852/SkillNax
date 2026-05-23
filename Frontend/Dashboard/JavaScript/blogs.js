
const loadTableData = async (url, renderRow) => {
    try {

        const res = await fetch(url);
        const result = await res.json();

        const table = document.querySelector(".main table tbody");

        table.innerHTML = "";

        result.data.forEach((item, index) => {
            table.innerHTML += renderRow(item, index);
        });

    } catch (error) {
        console.log(error);
    }
};
loadTableData("http://localhost:3000/api/blogs/all", (item, index) => {
    return `
        <tr>
            <td>${index + 1}</td>
          <td><img src="${item.image}" alt=""></td>
            <td>${item.title}</td>
            <td>${item.date}</td>
            <td>${item.description}</td>
           <td class="actonbtn">

                        <i class="fa-solid fa-trash" onclick="blogDelete('${item._id}')"></i>
                        <i class="fa-solid fa-pen-to-square" onclick="editBlog('${item._id}')"></i>

                    

                    </td>
        </tr>
    `;
});
loadTableData()
const blogDelete = async (id) => {

    const confirmDelete = confirm(
        "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:3000/api/blogs/delete/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (response.ok) {

            alert(result.message);

            // RELOAD TABLE
            loadTableData();

        } else {

            alert(result.message);

        }

    } catch (error) {

        console.log(error);

    }

};

loadTableData()


const openpop = document.querySelector("#popbtn");
const pop = document.querySelector("#pop")
pop.style.display = "none"

const editBlog = async (id) => {
 if (pop.style.display = "none") {
        pop.style.display = "block"
    }
    else {
        pop.style.display = "none"
    }
    document.querySelector("#closebtn").addEventListener("click", () => {
        pop.style.display = "none"
    })


    const BASE_URL = "http://localhost:3000/api/blogs";


    if (!id) {
        alert("Blog ID missing in URL");
        return;
    }

    try {

        const response = await fetch(`${BASE_URL}/single/${id}`);
        const result = await response.json();


        document.querySelector("#imagePreview").src = result.data.image;
        document.querySelector("#title").value = result.data.title;
        document.querySelector("#description").value = result.data.description;

    } catch (error) {
        console.log(error);
    }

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
};

