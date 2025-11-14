import {
    inputCompanyName,
    inputContractType,
    inputDescription,
    inputId,
    inputJobTitle,
    projectsContainer,
    skillsContainer
} from "./main.js";

// Step 1: Create the displayJobs function
function displayJobs(jobs) {
    const listingsContainer = document.getElementById('listings-container');
    listingsContainer.innerHTML = '';

    // Loop through the jobs and create the HTML for each one
    jobs.forEach(job => {
        const jobElement = document.createElement('div');
        jobElement.classList.add('listing');
        jobElement.setAttribute('data-id', job.id);

        jobElement.innerHTML = `
            <h3>${job.jobTitle} at ${job.companyName}</h3>
            <p><strong>Contract:</strong> ${job.contractType}</p>
            <p><strong>Description:</strong> ${job.description}</p>
            <div><strong>Skills:</strong> ${job.skills.join(', ')}</div>
            <div>
                <strong>Projects:</strong>
                <ul>
                    ${job.projects?.map(p => `<li><strong>${p.name}</strong> (${p.duration}): ${p.definition}</li>`).join('')}
                </ul>
            </div>
            <div class="actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        // Append the new element to the container
        listingsContainer.appendChild(jobElement);
    });
}

// Step 2: Create the clearForm function
function clearForm() {
    // Clear all the input fields in the form
    inputId.value = '';
    inputCompanyName.value = '';
    inputJobTitle.value = '';
    inputContractType.value = '';
    inputDescription.value = '';
    skillsContainer.innerHTML = '';
    projectsContainer.innerHTML = '';
}

// Step 3: Create the populateForm function

function populateForm(job) {
    // Populate the form fields with the data from the job object
    inputId.value = job.id;
    inputCompanyName.value = job.companyName;
    inputJobTitle.value = job.jobTitle;
    inputContractType.value = job.contractType;
    inputDescription.value = job.description;

    setSkills(job.skills ?? []);
    setProjects(job.projects ?? []);
}

// Step 4: Create the addSkillInput function
function addSkillInput() {
    // Append the new skill item to the skills container
    skillsContainer.appendChild(renderSkill());
}

function renderSkill(value = '') {
    const skillItem = document.createElement('div');
    skillItem.classList.add('skill-item');
    skillItem.innerHTML = `
        <input type="text" class="skill" value="${value}" placeholder="Enter a skill">
        <button type="button" class="btn-delete-skill">Remove</button>
    `;

    return skillItem;
}

// Step 5: Create the addProjectBlock function
function addProjectBlock() {
    // Append the new project block to the projects container
    projectsContainer.appendChild(renderProject());
}

function renderProject(project = null) {
    const projectBlock = document.createElement('div');
    projectBlock.classList.add('project-block');
    projectBlock.innerHTML = `
        <div class="form-group">
            <input type="text" class="project-name" placeholder="Project Name" value="${project?.name || ''}">
        </div>
        <div class="form-group">
            <input type="text" class="project-duration" placeholder="Project Duration" value="${project?.duration || ''}">
        </div>
        <div class="form-group">
            <textarea class="project-definition" placeholder="Project Definition">${project?.definition || ''}</textarea>
        </div>
        <button type="button" class="btn-delete-project">Remove Project</button>
    `;

    return  projectBlock;
}

// Step 6: Create the getSkills and getProjects functions
function getSkills() {
   return Array.from(skillsContainer.children).map(skillItem => skillItem.querySelector('.skill').value);
}

function getProjects() {
    return Array.from(projectsContainer.children).map((div) => {
        return {
            name: div.querySelector('.project-name').value,
            duration: div.querySelector('.project-duration').value,
            definition: div.querySelector('.project-definition').value
        };
    })
}

// Step 7: Create the setSkills and setProjects functions
function setSkills(skills) {
    skillsContainer.innerHTML = "";
    skillsContainer.append(...skills.map(renderSkill));
}

function setProjects(projects) {
    projectsContainer.innerHTML = "";
    projectsContainer.append(...projects.map(renderProject));
}

export { displayJobs, clearForm, populateForm, addSkillInput, addProjectBlock, getSkills, getProjects, setSkills, setProjects };
