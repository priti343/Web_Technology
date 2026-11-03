const form = document.getElementById("registrationForm");

const username = document.getElementById("username");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const age = document.getElementById("age");

const successMessage = document.getElementById("successMessage");

// Show an error or mark the field as valid.
function showResult(input, errorId, message) {
    const errorElement = document.getElementById(errorId);
    const isValid = message === "";

    errorElement.textContent = message;

    input.classList.toggle("valid", isValid);
    input.classList.toggle("invalid", !isValid);

    input.setAttribute("aria-invalid", String(!isValid));

    return isValid;
}

// Check username.
function validateUsername() {
    const value = username.value.trim();

    if (value.length < 5) {
        return showResult(
            username,
            "usernameError",
            "Username must contain at least 5 characters."
        );
    }

    return showResult(username, "usernameError", "");
}

// Check password.
function validatePassword() {
    const value = password.value;

    const hasNumber = /[0-9]/.test(value);
    const hasSpecialCharacter = /[^a-zA-Z0-9\s]/.test(value);

    if (!hasNumber || !hasSpecialCharacter) {
        return showResult(
            password,
            "passwordError",
            "Include at least one number and one special character."
        );
    }

    return showResult(password, "passwordError", "");
}

// Check confirm password.
function validateConfirmPassword() {
    const value = confirmPassword.value;

    if (value === "") {
        return showResult(
            confirmPassword,
            "confirmError",
            "Please confirm your password."
        );
    }

    if (value !== password.value) {
        return showResult(
            confirmPassword,
            "confirmError",
            "Passwords do not match."
        );
    }

    return showResult(confirmPassword, "confirmError", "");
}

// Check age.
function validateAge() {
    const value = age.value;

    if (value === "") {
        return showResult(age, "ageError", "Please enter your age.");
    }

    const numericAge = Number(value);

    if (
        !Number.isInteger(numericAge) ||
        numericAge < 18 ||
        numericAge > 60
    ) {
        return showResult(
            age,
            "ageError",
            "Age must be a whole number between 18 and 60."
        );
    }

    return showResult(age, "ageError", "");
}

// Clear the previous success message when the user edits.
form.addEventListener("input", function () {
    successMessage.textContent = "";
});

// Validate fields while the user types.
username.addEventListener("input", validateUsername);

password.addEventListener("input", function () {
    validatePassword();

    // Recheck matching when the original password changes.
    if (confirmPassword.value !== "") {
        validateConfirmPassword();
    }
});

confirmPassword.addEventListener("input", validateConfirmPassword);
age.addEventListener("input", validateAge);

// Check every field when Register is clicked.
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const usernameValid = validateUsername();
    const passwordValid = validatePassword();
    const confirmValid = validateConfirmPassword();
    const ageValid = validateAge();

    if (usernameValid && passwordValid && confirmValid && ageValid) {
        successMessage.textContent =
            "All details are valid! Form validation successful.";
    } else {
        successMessage.textContent = "";

        // Move the cursor to the first invalid field.
        form.querySelector(".invalid").focus();
    }
});