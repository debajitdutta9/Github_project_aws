(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const status = form.querySelector("[data-form-status]");
  const recipient = form.dataset.recipient?.trim() || "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.className = "form-status";
    if (!form.reportValidity()) return;

    if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
      status.classList.add("error");
      status.textContent = "Your message has not been sent. Add a valid email in the form’s data-recipient attribute, or connect a secure email service.";
      return;
    }

    const values = new FormData(form);
    const subject = String(values.get("subject"));
    const body = `From: ${String(values.get("name"))} (${String(values.get("email"))})\n\n${String(values.get("message"))}`;
    status.classList.add("success");
    status.textContent = "Your email app should open with this message ready. It has not been sent by this website.";
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
