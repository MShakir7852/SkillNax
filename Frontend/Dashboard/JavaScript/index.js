const loadTableData = async () => {
    const resons = await fetch("http://localhost:3000/api/course/all");
    // console.log(resons);
    const result = await resons.json();

    // table.innerHTML = "";

    const table = document.querySelector("tbody");
    result.data.map((item, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td><img src=${item.image} alt=""></td>
                <td>${item.name}</td>
                <td>RS.${item.totalFee}/-</td>
            <td>RS.${item.discountedFee}/-</td>
            <td>${item.description}</td>
            <td>${item.courseDuration}</td>
            <td class="actonbtn">
                           <i class="fa-solid fa-trash" onclick="courseDelete('${item._id}')"></i>
                      

    
                         <i class="fa-solid fa-pen-to-square" onclick="editcourse('${item._id}')"></i>
                      

                    </td>
        </tr>
    `;
    })
};


const countUsers = async () => {
    try {
        const response = await fetch("http://localhost:3000/api/auth/user/totalUsers");

        const result = await response.json();

        const box = document.querySelector(".student");

        box.innerHTML = `
        <h5>Total User</h5>
        <hr>
            <p>${result.data}</p>
        `;

    } catch (error) {
        console.log(error);
    }
};

const countCourses = async () => {
    try {
        const response = await fetch("http://localhost:3000/api/course/count");

        const result = await response.json();

        const box = document.querySelector(".Courses");

        box.innerHTML = `
        <h5>Total Courses</h5>
        <hr>
            <p>${result.data}</p>
        `;

    } catch (error) {
        console.log(error);
    }
};

const countTeams = async () => {
    try {
        const response = await fetch("http://localhost:3000/api/team/count");

        const result = await response.json();

        const box = document.querySelector(".Teams");

        box.innerHTML = `
        <h5>Teams</h5>
        <hr>
            <p>${result.data}</p>
        `;

    } catch (error) {
        console.log(error);
    }
};
const countBlogs = async () => {
    try {
        const response = await fetch("http://localhost:3000/api/blogs/count");
        const result = await response.json();
        const box = document.querySelector(".Blogs");
        box.innerHTML = `
        <h5>Total Blogs</h5>
        <hr>
        <p>${result.data}</p>
        `;
    }

    catch (error) {
        console.log(error);
    }
};

const countEnrollments = async () => {
    try {
        const response = await fetch("http://localhost:3000/api/enroll/totalEnrollment");
        const result = await response.json();
        const box = document.querySelector(".Enrollment");
        box.innerHTML = `
        <h5>Total Enrollments</h5>
        <hr>
        <p>${result.totalEnrollment}</p>
        `;
    }
    catch (error) {
        console.log(error);
    }
};

loadTableData();
countUsers();
countCourses();
countTeams();
countBlogs();
countEnrollments();
const courseDelete = async (id) => {

    const confirmDelete = confirm(
        "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:3000/api/course/delete/${id}`,
            {
                method: "DELETE"
            }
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

const getSingleCourse = async () => {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    const response = await fetch(`http://localhost:3000/api/course/${id}`);

    const result = await response.json();


    document.querySelector("#title").value = result.data.title;
    document.querySelector("#price").value = result.data.price;
};
const editcourse = (id) => {
    window.location.href = `editForm.html?id=${id}`;

};

