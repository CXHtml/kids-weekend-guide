const modal = document.querySelector(".qr-modal");
const modalTitle = document.querySelector("#qr-title");
const noteLabel = document.querySelector(".qr-note-label");
const modalImage = document.querySelector(".qr-image");
const directLink = document.querySelector(".qr-direct-link");
const countLabel = document.querySelector(".qr-count");
const prevButton = document.querySelector("[data-qr-prev]");
const nextButton = document.querySelector("[data-qr-next]");

let activeNotes = [];
let activeIndex = 0;

function renderActiveNote() {
  const note = activeNotes[activeIndex];
  if (!note) return;

  noteLabel.textContent = note.title;
  modalImage.src = note.qr;
  modalImage.alt = `${modalTitle.textContent} - ${note.title}的小红书二维码`;
  directLink.href = note.url;
  countLabel.textContent = `${activeIndex + 1} / ${activeNotes.length}`;

  const hasMultiple = activeNotes.length > 1;
  prevButton.hidden = !hasMultiple;
  nextButton.hidden = !hasMultiple;
  countLabel.hidden = !hasMultiple;
}

function openQrModal(trigger) {
  const group = trigger.closest(".source-links");
  activeNotes = Array.from(group.querySelectorAll("[data-note-qr]")).map((item) => ({
    title: item.dataset.noteTitle,
    url: item.dataset.noteUrl,
    qr: item.dataset.noteQr,
  }));
  activeIndex = 0;

  modalTitle.textContent = trigger.dataset.place || "小红书参考笔记";
  renderActiveNote();
  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeQrModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function shiftQr(delta) {
  if (activeNotes.length < 2) return;
  activeIndex = (activeIndex + delta + activeNotes.length) % activeNotes.length;
  renderActiveNote();
}

document.querySelectorAll(".qr-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => openQrModal(trigger));
});

document.querySelectorAll("[data-close-qr]").forEach((button) => {
  button.addEventListener("click", closeQrModal);
});

prevButton.addEventListener("click", () => shiftQr(-1));
nextButton.addEventListener("click", () => shiftQr(1));

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeQrModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeQrModal();
  }
  if (event.key === "ArrowLeft" && !modal.hidden) {
    shiftQr(-1);
  }
  if (event.key === "ArrowRight" && !modal.hidden) {
    shiftQr(1);
  }
});
