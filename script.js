const form = document.getElementById("signup-form");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let isValid = true;

      // Email check
      const emailValue = email.value.trim();
      if (emailValue === "") {
        emailError.textContent = "Email is required";
        isValid = false;
      } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
        emailError.textContent = "Enter a valid email";
        isValid = false;
      } else {
        emailError.textContent = "";
      }

      // Password check
      const passwordValue = password.value.trim();
      if (passwordValue === "") {
        passwordError.textContent = "Password is required";
        isValid = false;
      } else if (passwordValue.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        isValid = false;
      } else {
        passwordError.textContent = "";
      }

      // Confirm password check
      const confirmPasswordValue = confirmPassword.value.trim();
      if (confirmPasswordValue === "") {
        confirmPasswordError.textContent = "Please confirm your password";
        isValid = false;
      } else if (confirmPasswordValue !== passwordValue) {
        confirmPasswordError.textContent = "Passwords do not match";
        isValid = false;
      } else {
        confirmPasswordError.textContent = "";
      }

      // Final result
      if (isValid) {
        alert("Signup successful ✅");
        form.reset();
      }
    });
