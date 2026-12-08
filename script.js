
/* ======================== 1. DIGITAL CLOCK ======================== */

function updateClock()
{
    const clock = document.getElementById("clock");

    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();

setInterval(updateClock, 1000);



/* ======================== 2. ROVER SEARCH ======================== */

const searchInput = document.getElementById("rover-search");

const fleetBody = document.getElementById("fleet-body");


if(searchInput && fleetBody)
{
    searchInput.addEventListener("input", function()
    {
        const searchValue = searchInput.value.toLowerCase();

        const rows = fleetBody.getElementsByTagName("tr");

        for(let i = 0; i < rows.length; i++)
        {
            const roverData = rows[i].textContent.toLowerCase();

            if(roverData.includes(searchValue))
            {
                rows[i].style.display = "";
            }
            else
            {
                rows[i].style.display = "none";
            }
        }

    });
}



/* ======================== 3. SELECT ROVER ROW ======================== */

if(fleetBody)
{
    fleetBody.addEventListener("click", function(event)
    {
        const selectedRow = event.target.closest("tr");

        if(selectedRow)
        {
            const rows = fleetBody.getElementsByTagName("tr");

            for(let i = 0; i < rows.length; i++)
            {
                rows[i].classList.remove("selected-row");
            }

            selectedRow.classList.add("selected-row");
        }

    });
}



/* ========================  4. DISPATCH MISSION  ======================== */

const dispatchButton = document.getElementById("dispatch-open");


if(dispatchButton)
{
    dispatchButton.addEventListener("click", function()
    {
        alert("Mission Dispatch Panel\n\nMission control is ready!\n\nSelect a rover and assign a mission.");

    });
}
<<<<<<< HEAD


/* ============================= */
/* LIVE REGISTRATION VALIDATION */
/* ============================= */

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

const usernameError = document.getElementById("username-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const confirmError = document.getElementById("confirm-error");


// 1. USERNAME LIVE VALIDATION

username.addEventListener("input", function() {

    if (username.value.trim().length < 3) {

        usernameError.textContent =
            "Username must contain at least 3 characters.";

    } else {

        usernameError.textContent = "✓ Username looks good!";
        usernameError.style.color = "#39d6a0";

    }

});


// 2. EMAIL LIVE VALIDATION

email.addEventListener("input", function() {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {

        emailError.textContent =
            "Please enter a valid email address.";

        emailError.style.color = "#ff6b6b";

    } else {

        emailError.textContent = "✓ Valid email address!";
        emailError.style.color = "#39d6a0";

    }

});


// 3. PASSWORD LIVE VALIDATION

password.addEventListener("input", function() {

    const value = password.value;

    const hasLength = value.length >= 8;
    const hasUppercase = /[A-Z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[^A-Za-z0-9\s]/.test(value);

    if (!hasLength) {

        passwordError.textContent =
            "Password must have at least 8 characters.";

    } else if (!hasUppercase) {

        passwordError.textContent =
            "Add at least one uppercase letter.";

    } else if (!hasNumber) {

        passwordError.textContent =
            "Add at least one number.";

    } else if (!hasSpecial) {

        passwordError.textContent =
            "Add at least one special symbol.";

    } else {

        passwordError.textContent =
            "✓ Strong password!";

        passwordError.style.color = "#39d6a0";

    }

    if (value !== confirmPassword.value) {

        confirmError.textContent =
            "Passwords do not match.";

        confirmError.style.color = "#ff6b6b";

    } else if (confirmPassword.value !== "") {

        confirmError.textContent =
            "✓ Passwords match!";

        confirmError.style.color = "#39d6a0";

    }

});


// 4. CONFIRM PASSWORD LIVE VALIDATION

confirmPassword.addEventListener("input", function() {

    if (confirmPassword.value !== password.value) {

        confirmError.textContent =
            "Passwords do not match.";

        confirmError.style.color = "#ff6b6b";

    } else {

        confirmError.textContent =
            "✓ Passwords match!";

        confirmError.style.color = "#39d6a0";

    }

});


// 5. FORM SUBMISSION

const registrationForm =
    document.getElementById("registration-form");

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const passwordPattern =
        /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])(?=\S{8,}$).+$/;

    const isValid =
        username.value.trim().length >= 3 &&
        emailPattern.test(email.value.trim()) &&
        passwordPattern.test(password.value) &&
        password.value === confirmPassword.value;

    if (isValid) {

        alert("Registration successful!");

        registrationForm.reset();

        usernameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
        confirmError.textContent = "";

    } else {

        alert("Please correct all form errors!");

    }

});
=======
>>>>>>> fbe26aa6ab3fc0cce52f4481b1e98f51008d9721
