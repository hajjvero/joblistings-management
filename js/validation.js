import {inputCompanyName ,inputJobTitle, inputDescription} from "./main.js";

const validationRules = {
    'company-name': {
        regex: /^[a-zA-Z0-9\s,.'-]{2,50}$/,
        message: "Company name must be 2-50 characters long."
    },
    'job-title': {
        regex: /^[a-zA-Z0-9\s,.'-]{2,50}$/,
        message: "Job title must be 2-50 characters long."
    },
    'description': {
        regex: /.{10,}/,
        message: "Description must be at least 10 characters long."
    }
};

// Step 1: Create the toggleError function
function toggleError(field, show, message = '') {
    const errorDisplay = document.getElementById(`${field.id}-error`);
    errorDisplay.textContent = message;
    errorDisplay.classList.toggle('hidden', show);
}

// Step 2: Create the validateField function
function validateField(field, value) {
    if (validationRules[field.id].regex.test(value)) {
        toggleError(field, true);
        return true;
    } else {
        toggleError(field, false, validationRules[field.id].message);
    }
    return false;
}

// Step 3: Create the validateForm function
function validateForm() {
    let isValide = true;
    for (let key in validationRules) {
        switch (key) {
            case inputCompanyName.id:
                if (!validateField(inputCompanyName, inputCompanyName.value.trim())) {
                    isValide = false;
                }
                break;
            case inputJobTitle.id:
                if (!validateField(inputJobTitle, inputJobTitle.value.trim())) {
                    isValide = false;
                }
                break;
            case inputDescription.id:
                if (!validateField(inputDescription, inputDescription.value.trim())) {
                    isValide = false;
                }
                break;
        }
    }
    return isValide;
}

export { validateForm, validateField, toggleError };
