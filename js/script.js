const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good morning, I am Vyshnavi";
}
else if (currentHour < 16) {
    greeting.textContent = "Good afternoon, I am Vyshnavi";
}
else {
    greeting.textContent = "Good evening, I am Vyshnavi";
}

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const themeButton = document.querySelector(".theme-btn");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light";
    }
    else {
        themeButton.textContent = "Dark";
    }
});

const projects = [
    {
        image: "images/buddy.png",
        alt: "Buddy AI chatbot project",
        title: "Buddy AI",
        description: "A chatbot that chats like a friend.",
        link: "https://buddy-ai-bw79mv532plmnhuqewq2mh.streamlit.app/"
    },
    {
        image: "images/wake.png",
        alt: "Buddy AI Keep Alive GitHub workflow project",
        title: "Buddy AI Keep Alive",
        description: "A GitHub workflow project that stops the deployed Buddy AI application from going into sleep mode.",
        link: "https://github.com/Vyshnavi-Pati/buddy-ai-keepalive"
    },
    {
        image: "images/w.png",
        alt: "WhatsApp Group Notifications Filter machine learning project",
        title: "WhatsApp Group Notifications Filter",
        description: "An ML-based WhatsApp group notification classifier that filters unimportant messages and reduces redundancy.",
        link: "https://github.com/Vyshnavi-Pati/Smart_Class_Notification_Filter"
    }
];

const projectList = document.getElementById("project-list");

for (let i = 0; i < projects.length; i++) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.src = projects[i].image;
    image.alt = projects[i].alt;

    const title = document.createElement("h4");
    title.textContent = projects[i].title;

    const description = document.createElement("p");
    description.textContent = projects[i].description;

    const link = document.createElement("a");
    link.href = projects[i].link;
    link.textContent = "View project";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.addEventListener("click", function(event) {
        const answer = confirm("Do you want to open this project?");
        if (!answer) {
            event.preventDefault();
        }
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(link);

    projectList.appendChild(card);
}

const contactForm = document.getElementById("contactForm");
const formErrors = document.getElementById("formErrors");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("mail").value.trim();
    const message = document.getElementById("msg").value.trim();

    let errors = [];

    if (name.length < 3) {
        errors.push("Name must contain at least 3 characters.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (message.length < 10) {
        errors.push("Message must contain at least 10 characters.");
    }

    if (errors.length > 0) {
        formErrors.innerHTML = errors.join("<br>");
    }
    else {
        formErrors.textContent = "Your form has been validated successfully!";
        contactForm.reset();
    }
});

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    }
    else {
        backToTop.classList.remove("show");
    }
});


alert("Welcome to Vyshnavi's portfolio!");