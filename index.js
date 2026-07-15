const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
const projectGrid=document.getElementById("projectGrid");

menuToggle.addEventListener("click",()=>{
    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link=>{
    link.addEventListener("click",()=>{
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

const createProjectCard=project=>{
    const article=document.createElement("article");
    article.className="project-card";

    article.innerHTML=`
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}">
        </div>

        <div class="project-content">
            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-tags">
                ${project.tags.map(tag=>`<span>${tag}</span>`).join("")}
            </div>

            <div class="project-actions">
                <a href="${project.preview}" target="_blank" class="btn btn-primary">Live Preview</a>
                <a href="${project.contact}" target="_blank" class="btn btn-secondary">Use This Template</a>
            </div>
        </div>
    `;

    return article;
};

projects.forEach(project=>{
    projectGrid.appendChild(createProjectCard(project));
});