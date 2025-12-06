const submitBtn = document.querySelector("#btn-submit");
const popup = document.querySelector("#pop-up");
const okBtn = document.querySelector("#btn-ok");

submitBtn.addEventListener("click", () => {
  popup.classList.add("open-pop-up");
});

okBtn.addEventListener("click", () => {
  popup.classList.remove("open-pop-up");
});
