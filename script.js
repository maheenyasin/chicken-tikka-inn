const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

mainNav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const filterButtons = document.querySelectorAll(".filter");
const dishes = document.querySelectorAll(".dish");
const emptyMsg = document.getElementById("emptyMsg");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    dishes.forEach(function (dish) {
      const show = category === "all" || dish.dataset.category === category;
      dish.hidden = !show;
      if (show) visibleCount++;
    });

    emptyMsg.hidden = visibleCount > 0;
  });
});

const form = document.getElementById("bookingForm");
const successMsg = document.getElementById("formSuccess");

function setError(fieldId, message) {
  const field = document.getElementById(fieldId);
  document.getElementById(fieldId + "Error").textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  successMsg.hidden = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const guests = Number(document.getElementById("guests").value);

  const nameOk = setError("name", name.length < 2 ? "Enter your full name." : "");
  const emailOk = setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address, like name@example.com.");
  const guestsOk = setError("guests", Number.isInteger(guests) && guests >= 1 && guests <= 12 ? "" : "Enter a whole number from 1 to 12.");

  if (nameOk && emailOk && guestsOk) {
    successMsg.textContent = "Thank you, " + name + ". We have received your request for " + guests + " and will email " + email + " to confirm.";
    successMsg.hidden = false;
    form.reset();
  }
});


document.getElementById("year").textContent = new Date().getFullYear();