// Assignment: 5.9 Creating Scalable Foundations
// Name: vingut8011
// Date: May 7, 2026

const project1 = {
    title: "Trip Stats Calculator",
    summary: "A webpage that calculates total miles traveled and fuel economy using user input.",
    imageUrl: "https://picsum.photos/150",
    repoLink: "https://github.com/vingut8011/trip-stats-calculator"
};

const project2 = {
    title: "User Profile Manager",
    summary: "A JavaScript project that uses objects and prototypes to organize user profile data.",
    imageUrl: "https://picsum.photos/150",
    repoLink: "https://github.com/vingut8011/user-profile-manager"
};

const project3 = {
    title: "Portfolio Webpage",
    summary: "A portfolio page that dynamically displays project information using JavaScript objects.",
    imageUrl: "https://picsum.photos/150",
    repoLink: "https://github.com/vingut8011/portfolio-webpage"
};

let projects = [project1, project2, project3];

const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "DOM Manipulation",
    "Session Storage"
];

if (!sessionStorage.getItem("projects")) {
    sessionStorage.setItem("projects", JSON.stringify(projects));
} else {
    projects = JSON.parse(sessionStorage.getItem("projects"));
}

const projectList = document.getElementById("projectList");

projects.forEach(function(project) {

    const projectCard = document.createElement("div");

    projectCard.innerHTML = `
        <h3>${project.title}</h3>
        <img src="${project.imageUrl}" alt="${project.title}">
        <p>${project.summary}</p>
        <a href="${project.repoLink}" target="_blank">
            View Repository
        </a>
        <hr>
    `;

    projectList.appendChild(projectCard);

});

const skillsList = document.getElementById("skillsList");

skills.forEach(function(skill) {

    const listItem = document.createElement("li");

    listItem.textContent = skill;

    skillsList.appendChild(listItem);

});