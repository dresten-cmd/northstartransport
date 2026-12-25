// North Star Logistics - Client Script (Mobile Nav + Discord Webhook Application)

// Replace with your actual Discord webhook URL before publishing
const DISCORD_WEBHOOK_URL = "https://ptb.discord.com/api/webhooks/1585891863175495731/xYrEOazQw6dG8Yi45Ks1w84mfvJJr3HqBVuBxLRZSmQ9qSTFctVOaW5hxvii-NStY1MS";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Application form submission handler -> Discord Webhook
  const appForm = document.getElementById("driver-application");
  const formStatus = document.getElementById("form-status");

  if (appForm && formStatus) {
    appForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const submitBtn = appForm.querySelector('button[type="submit"]');
      const name = document.getElementById("driver-name").value.trim();
      const discord = document.getElementById("discord").value.trim();
      const division = document.getElementById("division").value;
      const truckersmpInput = document.getElementById("truckersmp").value.trim();
      const experience = document.getElementById("experience").value.trim();

      const validTmpUrl = /^https?:\/\//i.test(truckersmpInput) ? truckersmpInput : null;

      if (!DISCORD_WEBHOOK_URL.startsWith("https://discord.com/api/webhooks/")) {
        formStatus.textContent = "Webhook URL is not configured yet in script.js.";
        formStatus.style.display = "block";
        return;
      }

      const payload = {
        username: "North Star Dispatch",
        embeds: [
          {
            title: "New Driver Application",
            color: 0xd4af37, // Gold (#D4AF37)
            fields: [
              { name: "Driver Name / Alias", value: name || "N/A", inline: true },
              { name: "Discord", value: discord || "N/A", inline: true },
              { name: "Division", value: division || "N/A", inline: false },
              {
                name: "TruckersMP Profile",
                value: validTmpUrl ? `[View Profile](${validTmpUrl})` : "Not provided",
                inline: false
              },
              {
                name: "Experience & Notes",
                value: experience ? experience.slice(0, 1024) : "N/A",
                inline: false
              }
            ],
            footer: { text: "North Star Logistics • ATS & ETS2" },
            timestamp: new Date().toISOString()
          }
        ]
      };

      try {
        if (submitBtn) submitBtn.disabled = true;
        formStatus.textContent = "Sending application to Discord...";
        formStatus.style.display = "block";

        const response = await fetch(DISCORD_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error(`Discord returned status ${response.status}`);
        }

        formStatus.textContent = `Application submitted, ${name}! Our recruitment team has received it on Discord.`;
        appForm.reset();
      } catch (error) {
        formStatus.textContent = "Could not send your application right now. Please try again or contact staff on Discord.";
        console.error("Webhook error:", error);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});
