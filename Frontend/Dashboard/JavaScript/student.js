const fetchUsers = async () => {
    try {
        const res = await fetch("http://localhost:3000/api/auth/user/getSignup");
        const result = await res.json();
        console.log(result);
        const table = document.querySelector(".main table tbody");
        table.innerHTML = "";

        result.data.map((item, index) => {
    
            table.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td>${item.email}</td>
                      <td>${item.phone}</td>
                        <td>${item.role}</td>
                    <td>${item.confirm_password}</td>
                    <td class="actonbtn">
                        <i class="fa-solid fa-trash" onclick="deleteUser('${item._id}')"></i>
                        <i class="fa-solid fa-pen-to-square" onclick="editUser('${item._id}')"></i>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.log(error);
    }
};
fetchUsers();

const deleteUser = async (id) => {
    window.location.href = "../HTML/student.html?id=" + id;
    try {

        const response = await fetch(
            `http://localhost:3000/api/auth/user/deleteUser/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (response.ok) {

            alert(result.message);
            fetchUsers();

        } else {

            alert(result.message);

        }

    } catch (error) {

        console.log(error);

    }
};




