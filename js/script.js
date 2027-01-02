
/* =========================================
   1. ACTIVE NAVIGATION
========================================= */
function setActiveNav() {
    const currentPage = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll("header nav a");

    links.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
}


/* =========================================
   2. HOME PAGE GREETING
========================================= */
function setGreeting() {
    const heading = document.querySelector(".home-text h1");

    if (!heading) return;

    const hour = new Date().getHours();
    let greeting = "Hello";

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    heading.textContent = greeting + ", I'm Gebreselassie Sisay";
}


/* =========================================
   3. SKILL BAR ANIMATION
========================================= */
function animateSkills() {
    const bars = document.querySelectorAll(".skill-level");

    bars.forEach(function (bar) {
        const width = bar.style.width;

        bar.style.width = "0%";
        bar.style.transition = "width 1s ease";

        setTimeout(function () {
            bar.style.width = width;
        }, 200);
    });
}


/* =========================================
   4. CONTACT FORM
========================================= */
function setupContactForm() {
    const form = document.querySelector(".contact-form");

    if (!form) return;

    const API_URL =
        "https://my-persenonal-website.onrender.com/backend/api/contact.php";

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("my-name").value.trim();
        const email = document.getElementById("my-email").value.trim();
        const subject = document.getElementById("my-subject").value.trim();
        const message = document.getElementById("my-message").value.trim();

        // Check empty fields
        if (!name || !email || !subject || !message) {
            alert("Please fill in all fields.");
            return;
        }

        const submitButton = form.querySelector('[type="submit"]');
        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        // Disable button while sending
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {
            // Send contact information to PHP backend
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message
                })
            });

            const result = await response.json();

            // Check server response
            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to send your message."
                );
            }

            // Success only after database insertion
            alert(
                "Thank you, " + name +
                "! Your message has been saved successfully."
            );

            form.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            alert(
                error.message ||
                "Unable to send your message. Please try again later."
            );

        } finally {
            // Enable button again
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        }
    });
}


/* =========================================
   5. AUTOMATIC FOOTER YEAR
========================================= */
function updateFooterYear() {
    const footerText = document.querySelector("footer p");

    if (footerText) {
        const year = new Date().getFullYear();

        footerText.innerHTML =
            "&copy; " + year + " Gebreselassie Sisay. All Rights Reserved.";
    }
}


/* =========================================
   6. PROJECT INFORMATION
========================================= */
const projects = {

    "student-result-portal": {
        title: "Student Result Portal",
        subtitle: "Academic Result Management System",

        description: "A web application that helps students access their academic results online.",

        purpose: "To practise building a result management system and understand how frontend applications communicate with backend services and databases.",

        technologies: ["React", "JavaScript", "Vite", "Bootstrap", "Neon"],

        features: [
            "Student result viewing",
            "Organized academic information",
            "User-friendly interface"
        ],

        demo: "https://student-result-portal.vercel.app",
        github: "https://github.com/Gebre-developer/student-result-portal"
    },


    "portfolio": {
        title: "Personal Portfolio Website",
        subtitle: "My Personal Website",

        description: "A personal website that presents my background, education, skills, projects and career goals.",

        purpose: "To practise HTML, CSS and JavaScript while presenting my work online.",

        technologies: ["HTML", "CSS", "JavaScript"],

        features: [
            "Personal introduction",
            "Education and skills",
            "Project showcase",
            "Contact information"
        ],

        demo: "",
        github: "https://github.com/Gebre-developer"
    },


    "netflix-clone": {
        title: "Netflix Clone",
        subtitle: "Movie Streaming Interface",

        description: "A frontend practice project inspired by the Netflix website.",

        purpose: "To improve my frontend development skills and understand modern website layouts.",

        technologies: ["To be confirmed"],

        features: [
            "Movie presentation interface",
            "Streaming-style design",
            "Responsive layout"
        ],

        demo: "",
        github: "https://github.com/Gebre-developer"
    },


    "ethiocare": {
        title: "EthioCare Connect",
        subtitle: "Digital Healthcare Platform",

        description: "A healthcare platform concept designed to connect patients with doctors, clinics and hospitals.",

        purpose: "To explore how technology can improve access to healthcare information and services.",

        technologies: ["React", "Node.js", "Neon", "Bootstrap"],

        features: [
            "Healthcare service discovery concept",
            "Patient and healthcare provider connections",
            "English and Amharic support concept"
        ],

        demo: "",
        github: "https://github.com/Gebre-developer"
    },


    "yetizta": {
        title: "Yetizta",
        subtitle: "Ethiopian Learning Platform",

        description: "An educational platform concept focused on supporting digital learning and access to educational resources.",

        purpose: "To explore how web applications can support education.",

        technologies: ["To be confirmed"],

        features: [
            "Digital learning concept",
            "Educational resource access",
            "Learning-focused platform design"
        ],

        demo: "",
        github: "https://github.com/Gebre-developer"
    },


    "ufms": {
        title: "University Facility Management System (UFMS)",
        subtitle: "Group Academic Software Engineering Project",

        description: "UFMS is a group academic project developed as part of our Software Engineering studies. It is designed to help a university organize its facility management and maintenance activities.",

        purpose: "To apply software engineering concepts and develop a practical system for managing university facilities and maintenance requests.",

        technologies: ["HTML", "CSS", "JavaScript", "PHP", "PostgreSQL (Neon)"],

        features: [
            "Maintenance request management",
            "Building management",
            "Maintenance staff management",
            "Task assignment",
            "User management"
        ],

        demo: "https://ufms-frontend.vercel.app",
        github: "https://github.com/Gebre-developer/UFMS"
    }

};


/* =========================================
   7. LOAD PROJECT DETAILS
========================================= */
function loadProjectDetails() {

    // Get project ID from URL
    const projectId = new URLSearchParams(window.location.search)
        .get("project");

    const project = projects[projectId];

    // Find HTML elements
    const title = document.getElementById("project-title");
    const subtitle = document.getElementById("project-subtitle");
    const description = document.getElementById("project-description");
    const purpose = document.getElementById("project-purpose");

    // Stop if not project details page
    if (!title) return;

    // Check if project exists
    if (!project) {
        title.textContent = "Project Not Found";
        subtitle.textContent = "Please select a project from the projects page.";
        description.textContent = "The requested project could not be found.";
        purpose.textContent = "";
        return;
    }

    // Display project information
    document.title = project.title + " | Project Details";

    title.textContent = project.title;
    subtitle.textContent = project.subtitle;
    description.textContent = project.description;
    purpose.textContent = project.purpose;


    // Display technologies
    const technologyList = document.getElementById("project-technologies");

    if (technologyList) {
        technologyList.innerHTML = "";

        project.technologies.forEach(function (technology) {
            const item = document.createElement("li");
            item.textContent = technology;
            technologyList.appendChild(item);
        });
    }


    // Display project features
    const featureList = document.getElementById("project-features");

    if (featureList) {
        featureList.innerHTML = "";

        project.features.forEach(function (feature) {
            const item = document.createElement("li");
            item.textContent = feature;
            featureList.appendChild(item);
        });
    }


    // Set demo and GitHub links
    const demoLink = document.getElementById("demo-link");
    const githubLink = document.getElementById("github-link");

    if (demoLink) {
        demoLink.href = project.demo || "#";
        demoLink.style.display = project.demo ? "inline-flex" : "none";
    }

    if (githubLink) {
        githubLink.href = project.github || "#";
        githubLink.style.display = project.github ? "inline-flex" : "none";
    }
}


/* =========================================
   8. RUN ALL FUNCTIONS
========================================= */
document.addEventListener("DOMContentLoaded", function () {

    setActiveNav();

    setGreeting();

    animateSkills();

    setupContactForm();

    updateFooterYear();

    loadProjectDetails();

});
