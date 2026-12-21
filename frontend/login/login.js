const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// Show and hide password
showPassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        showPassword.classList.add("is-visible");
        showPassword.setAttribute("aria-label", "Hide password");
    } else {
        password.type = "password";
        showPassword.classList.remove("is-visible");
        showPassword.setAttribute("aria-label", "Show password");
    }
});

// Form validation
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (password.value.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        message.style.color = "red";
    } else {
        const user = {
    name: "Shop Owner",
    role: "Administrator",
    shopName: "Demo Store"
};

sessionStorage.setItem("demoUser", JSON.stringify(user));

window.location.href = "../dashboard/dashboard.html";
        window.location.href = "../dashboard/dashboard.html";
    }
});