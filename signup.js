const form = document.getElementById("signupForm");
const message = document.getElementById("formMessage");



form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const interest = document.getElementById("interest").value;
    const story = document.getElementById("story").value.trim();

    message.style.color = "#39ff14";

    if (name === "") {
        message.style.color = "#ff4d4d";
        message.textContent = "Name is required.";
        return;
    }

    if (email === "") {
        message.style.color = "#ff4d4d";
        message.textContent = "Email is required.";
        return;
    }

    if (!email.includes("@")) {
        message.style.color = "#ff4d4d";
        message.textContent = "Please enter a valid email.";
        return;
    }

    if (interest === "") {
        message.style.color = "#ff4d4d";
        message.textContent = "Please select an interest.";
        return;
    }

    if (story === "") {
        message.style.color = "#ff4d4d";
        message.textContent = "Your story is required.";
        return;
    }

    message.textContent = "Sign up successful!";
    form.reset();
});