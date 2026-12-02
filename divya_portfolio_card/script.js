// Display the current year automatically in the footer.
const yearElement = document.getElementById("currentYear");
yearElement.textContent = new Date().getFullYear();

// Change between light mode and dark mode.
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀";
    themeToggle.setAttribute("aria-label", "Switch to light theme");
  } else {
    themeToggle.textContent = "☾";
    themeToggle.setAttribute("aria-label", "Switch to dark theme");
  }
});

// Copy the email address when the visitor clicks the button.
const copyButton = document.getElementById("copyEmail");
const statusMessage = document.getElementById("statusMessage");

copyButton.addEventListener("click", async function () {
  const emailAddress = "divyar0226@gmail.com";

  try {
    await navigator.clipboard.writeText(emailAddress);
    statusMessage.textContent = "Email address copied successfully!";
  } catch (error) {
    statusMessage.textContent = "You can contact me at: " + emailAddress;
  }
});
  