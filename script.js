document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Application form submission handler
  const appForm = document.getElementById("driver-application");
  const formStatus = document.getElementById("form-status");

  if (appForm && formStatus) {
    appForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("driver-name").value.trim() || "Driver";
      formStatus.textContent = `Thank you, ${name}! Your application to North Star Logistics has been received (demo mode). Connect Formspree or Discord Webhooks to receive live submissions.`;
      formStatus.style.display = "block";
      appForm.reset();
    });
  }
});
