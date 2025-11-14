export const jobs = [];

// Step 1: Create the getJobs function
function getJobs() {
    const savedJobs = localStorage.getItem("jobs");
    if (savedJobs)
    {
        jobs.push(...JSON.parse(savedJobs));
    }
    return jobs;
}

// Step 2: Create the getJob function
function getJob(id) {
    return jobs.find((job) => job.id == id)
}

// Step 3: Create the addJob function
function addJob(job) {
    // Get all jobs
    // Add the new job to the array
    // Save the updated array to localStorage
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
