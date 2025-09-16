// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Form validation + simulate submit
function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const status = document.getElementById("form-status");

  // Reset status
  status.style.color = "red";
  status.innerText = "";

  // Validation rules
  if (name.value.trim() === "") {
    status.innerText = "Please enter your name.";
    name.focus();
    return;
  }

  if (email.value.trim() === "") {
    status.innerText = "Please enter your email.";
    email.focus();
    return;
  }

  // Email format validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    status.innerText = "Please enter a valid email address.";
    email.focus();
    return;
  }

  if (message.value.trim().length < 10) {
    status.innerText = "Message must be at least 10 characters.";
    message.focus();
    return;
  }

  // If all valid
  status.style.color = "green";
  status.innerText = `Thank you, ${name.value}! Your message has been sent.`;

  // Reset form
  document.querySelector("form").reset();
}
