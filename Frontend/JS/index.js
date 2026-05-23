const dropdown = document.querySelector('.services-dropdown');
const menu = document.querySelector('.servise');

document.addEventListener("DOMContentLoaded", () => {
    const admin = localStorage.getItem("adminData");

    if (!admin) {
        console.log("No admin found");
        return;
    }

    const adminData = JSON.parse(admin);
    console.log("Admin Data:", adminData);
});


menu.addEventListener('mouseenter', () => {
    dropdown.style.display = 'flex';
    dropdown.style.flexDirection = 'column';
});

menu.addEventListener('mouseout', () => {
    dropdown.style.display = 'none';
});

window.onscroll = function () {
    let scrollTop = document.documentElement.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let scrollPercent = (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width = scrollPercent + "%";
};

const texts = [
    "Transform Your Vision",
    "Build Your Future",
    "Grow Your Business",
    "Create Amazing Ideas"
];

let index = 0;

setInterval(() => {
    index++;

    if (index >= texts.length) {
        index = 0;
    }

    document.getElementById("changingText").innerHTML = texts[index];
}, 2000);


const menuToggle = () => {
    let menu = document.getElementById("menu");
    let humburgerbtn = document.querySelector(".first-btn");
    let humburgerbtn2 = document.querySelector(".second-btn");
    if (menu.style.display = 'none') {
        menu.style.display = 'flex';
        menu.style.alignContent = 'start';
        menu.style.flexDirection = 'column';
        menu.style.position = 'absolute';
        menu.style.top = "80px";
        menu.style.width = "100%";
        menu.style.zIndex = '999';
        menu.style.padding = "20px 0px";
        menu.style.backgroundColor = '#0c7779';
    }
    else {
        menu.style.display = 'none';
    }
    humburgerbtn.style.display = 'none';
    humburgerbtn2.style.display = 'block';


}
const menuToggle2 = () => {
    let menu = document.getElementById("menu");
    let humburgerbtn = document.querySelector(".first-btn");
    let humburgerbtn2 = document.querySelector(".second-btn");
    humburgerbtn.style.display = 'block';
    humburgerbtn2.style.display = 'none';
    menu.style.display = 'none';
}


const Team = async () => {
    try {
        const response = await fetch("http://localhost:3000/api/team/all");
        const result = await response.json();

        const teamData = result.data;


        document.querySelector(".member_img").innerHTML =
            `<img src="${teamData[0].image}" alt="">`;

        document.querySelector(".dtl").innerHTML =
            `<h4>${teamData[0].name}</h4>
            <p>${teamData[0].description}</p>
            <h5>Contact Number: ${teamData[0].phone}</h5>
            <h5>Email: ${teamData[0].email}</h5>
            <h6>⭐⭐⭐⭐</h6>

            <div class="link">
                <a href=""><i class="fa-brands fa-facebook"></i></a>
                <a href=""><i class="fa-brands fa-twitter"></i></a>
                <a href=""><i class="fa-brands fa-linkedin"></i></a>
            </div>

            <a href="">Contact Us</a>`;

        const member = document.querySelectorAll(".member");
        member.forEach((box, index) => {

            if (teamData[index]) {
                box.style.backgroundSize = "cover";
                box.style.backgroundPosition = "center";

                box.addEventListener("click", (index) => {

                    document.querySelector(".member_img").innerHTML =
                        `<img src="${teamData[index].image}" alt="">`;

                    document.querySelector(".dtl").innerHTML =
                        `<h4>${teamData[index].name}</h4>
                        <p>${teamData[index].description}</p>
                        <h5>Contact Number: ${teamData[index].phone}</h5>
                        <h5>Email: ${teamData[index].email}</h5>
                        <h6>⭐⭐⭐⭐</h6>

                        <div class="link">
                            <a href=""><i class="fa-brands fa-facebook"></i></a>
                            <a href=""><i class="fa-brands fa-twitter"></i></a>
                            <a href=""><i class="fa-brands fa-linkedin"></i></a>
                        </div>

                        <a href="">Contact Us</a>`;
                });
            }
        });

    } catch (error) {
        console.log("Error:", error);
    }
};

Team();

document.addEventListener("DOMContentLoaded", () => {

    const Courses = async () => {

        try {

            const response = await fetch("http://localhost:3000/api/course/all");
            const res = await response.json();
            const courseData = res.data;
            const container = document.querySelector(".OurTraining .row");

            if (!container) {
                console.log("Container not found");
                return;
            }


            container.innerHTML = "";


            courseData.forEach((item) => {

                container.innerHTML += `

                <div class="col-12 col-lg-4 col-sm-6"
                     data-aos="flip-right"
                     data-aos-duration="1000"
                     data-aos-delay="100">
<div class="header">
    <div class="img">
        <img src="${item.image}" alt="" width="50%" height="50%">
    </div>
</div>

<div class="body">

    <h4>${item.name}</h4>

    <h5 class="text-danger">
        Total Fee That Pay in Installment
    </h5>

    <h6 class="pb-3">
        ${item.totalFee || 0}/- PKR
    </h6>

    OR

    <h5 class="pt-3 text-danger">
        Discounted Fee if Pay in Advance
    </h5>

    <h6>
        ${item.discountedFee || 0}/- PKR
    </h6>

    <div class="disc">
        <h6>${item.description || "No Description"}</h6>
    </div>

    <div class="duration">

        <h6 class="text-danger">
            Course Duration:
        </h6>

        <h6>
            ${item.courseDuration || 0} Month
        </h6>

    </div>

    <h5>
        Start Freelancing With This Course
    </h5>

    <div class="btnm">

        <button
           id="courseDetailBtn" onClick="Detail('${item._id}')"
           class="btn bg-danger text-white">
            Course Detail
        </button>

        <button
           id="applyNowBtn" onClick="applyNow('${item._id}')"
           class="btn btn-mute border">
            Apply Now
        </button>

    </div>

</div>

                </div>
                `;
            });

        } catch (error) {

            console.log("Error:", error);

        }
    };

    Courses();

});
const pop = document.querySelector("#popup")
const close = document.querySelector("#closebtn")
const Detail = async (id) => {
    if (pop.style.display = "none") {
        pop.style.display = "block"
    }
    close.addEventListener("click", () => {
        pop.style.display = "none"
    })

    try {
        const response = await fetch(`http://localhost:3000/api/course/single/${id}`);

        const result = await response.json();
        const data = result.data;
        // console.log(result)
        document.querySelector("#popmenu").innerHTML = `
<div class="popup-card">

    <div class="popup-img">
        <img src="${data.image}" alt="">
    </div>

    <div class="popup-content">
        <h2>${data.name}</h2>
        <p>${data.description}</p>

        <div class="popup-fees">
            <div>
                <span>Total Fee</span>
                <h4>${data.totalFee}</h4>
            </div>

            <div>
                <span>Discount Fee</span>
                <h4 class="discount">${data.discountedFee}</h4>
            </div>
        </div>

        <div class="popup-duration">
            <strong>Course Duration:</strong>
            <span>${data.courseDuration}</span>
        </div>
    </div>

</div>
`;

    } catch (error) {

    }

}

document.addEventListener("DOMContentLoaded", () => {

    const Blogs = async () => {

        try {
            const response = await fetch("http://localhost:3000/api/blogs/all");

            const res = await response.json();


            const blogData = res.data || [];


            const container = document.querySelector(".blogs .blog");

            if (!container) {
                console.log("Container not found");
                return;
            }


            container.innerHTML = "";


            blogData.forEach((item) => {

                container.innerHTML += `

                <div class="blog1 card">

                    <img 
                        src="${item.image || './images/default.jpg'}" 
                        alt="blog image" 
                        class="card-image"
                    >

                    <div class="card-body">

                        <h3 class="card-title">
                            ${item.title || "No Title"}
                        </h3>

                        <div class="text d-flex">

                            <p class="border">
                                Blog
                            </p>

                            <p>
                                ${item.date || "No Date"}
                            </p>

                        </div>

                        <p class="card-text text-start">
                            ${item.description || "No Description"}
                        </p>

                        <button onclick="readMore('${item._id}')"
                        class="btn "
                        id="readbtn"
                        >Read More</button>
                       

                    </div>

                </div>
                `;
            });

        } catch (error) {

            console.log("Error:", error);

        }
    };

    Blogs();

});

const readMore = async (id) => {
    if (pop.style.display = "none") {
        pop.style.display = "block"
    }
    close.addEventListener("click", () => {
        pop.style.display = "none"
    })
    try {
        const response = await fetch(`http://localhost:3000/api/blogs/single/${id}`);
        const result = await response.json();
        const data = result.data;
        console.log(data)
        document.querySelector("#popmenu").innerHTML = `
         <div class="blog-card">

    <div class="blogimage">
        <img src="${data.image}" alt="">
    </div>
     <span>${data.date}</span>
    <div class="blog-content">
        <h1 class="title">${data.title}</h1>
        <p class="description">${data.description}</p>
    </div>

</div>`;

    } catch (error) {

    }
}
document.querySelector(".Enrollments").addEventListener("click", () => {
    const header = document.querySelector("header")
    const footer = document.querySelector("footer")
    header.style.display = 'flex';

    footer.style.display = 'flex';
    document.querySelector(".Enrollments").href = "../Frontend/HTML/Enrollment.html"

})







