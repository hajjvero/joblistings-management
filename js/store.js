// Step 1: Create the getJobs function
function getJobs() {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs  ? JSON.parse(savedJobs) : [];
}

// Step 2: Create the getJob function
// TODO: Implement the getJob function
function getJob(id) {
    // Get all jobs
    // Find the job with the matching id and return it
}

// Step 3: Create the addJob function
// TODO: Implement the addJob function
function addJob(job) {
    // Get all jobs
    // Add the new job to the array
    // Save the updated array to localStorage
}

// Step 4: Create the updateJob function
// TODO: Implement the updateJob function
function updateJob(updatedJob) {
    // Get all jobs
    // Map through the jobs and replace the one with the matching id
    // Save the updated array to localStorage
}

// Step 5: Create the deleteJob function
// TODO: Implement the deleteJob function
function deleteJob(id) {
    // Get all jobs
    // Filter out the job with the matching id
    // Save the updated array to localStorage
}

export { getJobs, getJob, addJob, updateJob, deleteJob };
