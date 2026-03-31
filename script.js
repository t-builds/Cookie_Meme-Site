const modal = document.getElementById("modal");
const modalBtn = document.getElementById("modal-close-btn");
const consentForm = document.getElementById("consent-form");
const modalText = document.getElementById("modal-text");
const modalInner = document.getElementById("modal-inner");
const declineBtn = document.getElementById("decline-btn");
const modalChoiseBtns = document.getElementById("modal-choice-btns");

setTimeout(function () {
  modal.style.display = "inline";
}, 1500);

function closeModal() {
  modal.style.display = "none";
}

modalBtn.addEventListener("click", closeModal);

consentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const consentFormData = new FormData(consentForm);
  const name = consentFormData.get("fullName");

  modalText.innerHTML = `
    <div class="modal-inner-loading">
        <img src="images/loading.svg" class="loading">
        <p id="uploadText">
            Uploading your data to the dark web...
        </p>
    </div>`;

  setTimeout(function () {
    document.getElementById("uploadText").innerText = "Making the sale...";
  }, 1500);

  setTimeout(function () {
    modalInner.innerHTML = `<h2>Thanks <span class="modal-display-name">${name}</span>, you sucker!</h2>
    <p>We just sold the rights to your eternal soul.</p>
    <div class="idiot-gif">
        <img src="images/laughing.gif">
    </div>
    `;
    modalBtn.disabled = false;
  }, 3000);
});

consentForm.addEventListener("reset", function (event) {
  event.preventDefault;
  closeModal();
});

declineBtn.addEventListener("mouseover", function () {
  modalChoiseBtns.classList.toggle("reverse");
});
