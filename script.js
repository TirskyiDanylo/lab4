// Завдання 1: (4 mod 10) + 1 = 5-й елемент через getElementById() та 6-й через querySelector()
const fifthElement = document.getElementById("target-id");
const sixthElement = document.querySelector(".target-qs");

if (fifthElement) {
  fifthElement.addEventListener("click", () => {
    fifthElement.classList.toggle("alt-style-id");
  });
}

if (sixthElement) {
  sixthElement.addEventListener("click", () => {
    sixthElement.classList.toggle("alt-style-qs");
  });
}

// Завдання 2: Керування зображенням (Додати, Збільшити, Зменшити, Видалити)
const cityLink = document.getElementById("city-link");
const btnAdd = document.getElementById("btn-add");
const btnZoomIn = document.getElementById("btn-zoom-in");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnRemove = document.getElementById("btn-remove");

const IMAGE_SRC = "kyiv.jpg";
const DEFAULT_WIDTH = 500;
const STEP = 60;
const MIN_WIDTH = 120;
const MAX_WIDTH = 900;

function getCurrentImage() {
  return document.getElementById("main-image");
}

function createImageElement() {
  const img = document.createElement("img");
  img.id = "main-image";
  img.src = IMAGE_SRC;
  img.alt = "Київ";
  img.style.width = `${DEFAULT_WIDTH}px`;
  return img;
}

btnAdd.addEventListener("click", () => {
  if (!getCurrentImage()) {
    cityLink.appendChild(createImageElement());
  }
});

btnZoomIn.addEventListener("click", () => {
  const img = getCurrentImage();
  if (!img) return;
  const currentWidth = parseFloat(getComputedStyle(img).width) || DEFAULT_WIDTH;
  const nextWidth = Math.min(MAX_WIDTH, currentWidth + STEP);
  img.style.width = `${nextWidth}px`;
});

btnZoomOut.addEventListener("click", () => {
  const img = getCurrentImage();
  if (!img) return;
  const currentWidth = parseFloat(getComputedStyle(img).width) || DEFAULT_WIDTH;
  const nextWidth = Math.max(MIN_WIDTH, currentWidth - STEP);
  img.style.width = `${nextWidth}px`;
});

btnRemove.addEventListener("click", () => {
  const img = getCurrentImage();
  if (img) {
    img.remove();
  }
});