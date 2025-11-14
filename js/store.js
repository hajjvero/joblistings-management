export const jobs = [];

// Step 1: Create the getJobs function
function getJobs() {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
}

// Step 2: Create the getJob function
function getJob(id) {
    return jobs.find((job) => job.id == id)
}

// Step 3: Create the addJob function
function addJob(job) {
    jobs.push(job);

    saveJobs();
}

// Step 4: Create the updateJob function
function updateJob(updatedJob) {
    const indexOfJob = jobs.findIndex((job) => job.id === updatedJob.id);
    if (indexOfJob !== -1) {
        jobs[indexOfJob] = updatedJob;
        saveJobs();
    }
}

// Step 5: Create the deleteJob function
function deleteJob(id) {
    jobs.splice(jobs.findIndex((job) => job.id === id), 1);
    saveJobs();
}

// Step  6: Create the saveJobs function
function saveJobs() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

export { getJobs, getJob, addJob, updateJob, deleteJob, saveJobs };
