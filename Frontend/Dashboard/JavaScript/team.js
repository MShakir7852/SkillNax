
const loadTableData = async (url, renderRow) => {
    try {

        const res = await fetch(url);
        const result = await res.json();

        const table = document.querySelector(".main table tbody");

        table.innerHTML = "";

        result.data.map((item, index) => {
            table.innerHTML += renderRow(item, index);
        });

    } catch (error) {
        console.log(error);
    }
};
loadTableData("http://localhost:3000/api/team/all", (item, index) => {
    console.log(item)
    return `
        <tr>
            <td>${index + 1}</td>
            <td><img src="${item.image}" alt=""></td>
            <td>${item.name}</td>
            <td>${item.description}</td>
            <td>${item.phone}</td>
            <td>${item.email}</td>
           <td class="actonbtn">

                        <i class="fa-solid fa-trash" onclick="deleteTeam('${item._id}')"></i>
                        <i class="fa-solid fa-pen-to-square" id="popbtn" onclick="editTeam('${item._id}')"></i>

                    </td>
        </tr>
    `;
});








// DELETE
const deleteTeam = async (id) => {

    const confirmDelete = confirm(
        "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:3000/api/team/delete/${id}`,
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
loadTableData();

const openpop = document.querySelector("#popbtn");
const pop = document.querySelector("#pop")
pop.style.display = "none"

const editTeam = async (id) => {

    if (pop.style.display = "none") {
        pop.style.display = "block"
    }
    else {
        pop.style.display = "none"
    }
document.querySelector("#closebtn").addEventListener("click",()=>{
     pop.style.display = "none"
})

    const BASE_URL = "http://localhost:3000/api/team";


    if (!id) return;

    try {

        const response = await fetch(`${BASE_URL}/single/${id}`);
        const result = await response.json();

        // console.log(result);

        document.querySelector("#name").value = result.data.name;
        document.querySelector("#description").value = result.data.description;
        document.querySelector("#phone").value = result.data.phone;
        document.querySelector("#email").value = result.data.email;

        document.querySelector("#image").src = result.data.image;

    } catch (error) {
        console.log(error);
    }





    document.querySelector("#image").addEventListener("change", (e) => {

        const file = e.target.files[0];

        if (file) {
            document.querySelector("#imagePreview").src = URL.createObjectURL(file);
        }

    });

    document.querySelector("#teamForm").addEventListener("submit", async (e) => {

        e.preventDefault();

        try {

            const formData = new FormData();

            formData.append("name", document.querySelector("#name").value);
            formData.append("description", document.querySelector("#description").value);
            formData.append("phone", document.querySelector("#phone").value);
            formData.append("email", document.querySelector("#email").value);

            const imageFile = document.querySelector("#image").files[0];

            if (imageFile) {
                formData.append("image", imageFile);
            }

            let url = BASE_URL;
            let method = "POST";


            if (id) {
                url = `${BASE_URL}/update/${id}`;
                method = "PUT";
            }

            const response = await fetch(url, {
                method: method,
                body: formData
            });

            const result = await response.json();

            // console.log(result);

            alert(id ? "Team Updated Successfully" : "Team Created Successfully");
            window.location.href = "../HTML/team.html";

        } catch (error) {
            console.log(error);
        }

    });
};
