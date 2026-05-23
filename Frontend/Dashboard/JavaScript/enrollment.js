const loadTableData = async () => {
    try {
        const res = await fetch("http://localhost:3000/api/enroll/getEnrollment");
        const result = await res.json();
        const table = document.querySelector(".main table tbody");
        table.innerHTML = "";

        result.data.forEach((item, index) => {
            table.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.fullname}</td>
                    <td>${item.phone}</td>
                    <td>${item.email}</td>
                    <td>${item.gender}</td>
                    <td>${item.course}</td>
                    <td>${item.payment}</td>
                    <td>${item.message}</td>
                    <td class="actonbtn">
                        <i class="fa-solid fa-trash" onclick="deleteEnrollment('${item._id}')"></i>
                        <i class="fa-solid fa-pen-to-square" onclick="editEnrollment('${item._id}')"></i>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.log(error);
    }
};




const deleteEnrollment = async (id) => {
    const confirmDelete = confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
        const response = await fetch(
            `http://localhost:3000/api/enroll/deleteEnrollment/${id}`,
            { method: "DELETE" }
        );
        const result = await response.json();

        if (response.ok) {
            alert(result.message);
            loadTableData();
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.log(error);
    }
};

const openpop = document.querySelector("#popbtn");
const pop = document.querySelector("#pop")
pop.style.display = "none"


const editEnrollment = async (id) => {
    if (pop.style.display = "none") {
        pop.style.display = "block"
    }
    else {
        pop.style.display = "none"
    }
    document.querySelector("#closebtn").addEventListener("click", () => {
        pop.style.display = "none"
    })


    try {

        const response = await fetch(`http://localhost:3000/api/enroll/getsingleEnrollment/${id}`);
        const result = await response.json();


        document.querySelector("#fullname").value = result.data.fullname;
        document.querySelector("#phone").value = result.data.phone;
        document.querySelector("#email").value = result.data.email;
        document.querySelector("#gender").value = result.data.gender;
        document.querySelector("#course").value = result.data.course;
        document.querySelector("#payment").value = result.data.payment;
        document.querySelector("#message").value = result.data.message;

    } catch (error) {
        console.log(error);
    }





    document.querySelector("#EnrollmentForm").addEventListener("submit", async (e) => {

        e.preventDefault();

        try {

            const data = {
                fullname: document.querySelector("#fullname").value,
                phone: document.querySelector("#phone").value,
                email: document.querySelector("#email").value,
                gender: document.querySelector("#gender").value,
                course: document.querySelector("#course").value,
                payment: document.querySelector("#payment").value,
                message: document.querySelector("#message").value
            };

            const response = await fetch(`http://localhost:3000/api/enroll/updateEnrollment/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            alert("Enrollment Updated Successfully");
            window.location.href = "../HTML/index.html";

        } catch (error) {
            console.log(error);
        }

    });
};

loadTableData();