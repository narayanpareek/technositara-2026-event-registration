const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();                       // stay on the page

  const name = form.elements["fullName"].value.trim();
  const email = form.elements["email"].value.trim();
  const mobile = form.elements["mobile"].value.trim();
  const eventChoice = form.elements["event"].value;
  const yearInput = form.querySelector('input[name="year"]:checked');

  // Collect the names of all empty fields
  const missing = [];
  if (name === "") missing.push("Full Name");
  if (email === "") missing.push("Email");
  if (mobile === "") missing.push("Mobile Number");
  if (eventChoice === "") missing.push("Event");
  if (yearInput === null) missing.push("Year");

  if (missing.length > 0) {
    showMessage("Please fill in: " + missing.join(", ") + ".", "error");
    return;
  }

  showMessage("Registration successful for " + name, "success");
  form.reset();
});

function showMessage(text, type) {
  message.textContent = text;                   // textContent keeps user input safe
  message.className = "message " + type;        // adds .error (red) or .success (green)
}
