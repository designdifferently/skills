const form = document.querySelector("#form");
function openForm() { form.hidden = false; }
function closeForm() { form.hidden = true; }
function send() {
  const email = form.querySelector("input");
  if (!email.value.includes("@")) {
    form.querySelectorAll("input").forEach((i) => (i.value = ""));
    form.querySelector(".err").textContent = "Invalid input";
    return;
  }
  form.hidden = true;
}
