const whatsapp = "https://wa.me/5491150960049";
const chatLink = message => `${whatsapp}?text=${encodeURIComponent(message)}`;

const filters = [...document.querySelectorAll("[data-filter]")];
const catalog = document.querySelector("#ramos-y-arreglos");
const flowerToggle = document.querySelector("#ramos-toggle");
const extraFlowers = document.querySelector("#ramos-adicionales");
const cakes = document.querySelector("#tortas");
const box = document.querySelector("#box-de-regalo");
const pricedTitle = document.querySelector("#priced-title");
const inquiryTitle = document.querySelector("#inquiry-title");
let catalogCategory = "todo";
let showAllFlowers = false;

function loadPhoto(image) {
  if (image.dataset.srcset) image.srcset = image.dataset.srcset;
  image.src = image.dataset.src;
  delete image.dataset.srcset;
  delete image.dataset.src;
}

const nearbyPhotos = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      nearbyPhotos.unobserve(entry.target);
      loadPhoto(entry.target);
    }
  }, {rootMargin: "160px"})
  : null;

function watchPhotos(container) {
  for (const image of container.querySelectorAll("img[data-src]")) {
    if (nearbyPhotos) nearbyPhotos.observe(image);
    else loadPhoto(image);
  }
}
watchPhotos(document);

function filterCatalog(category) {
  catalogCategory = category;
  for (const button of filters) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }
  for (const item of document.querySelectorAll("[data-category]")) {
    const matches = category === "todo" || item.dataset.category === category;
    item.hidden = !matches || (!showAllFlowers && item.hasAttribute("data-extra-flower"));
  }
  pricedTitle.hidden = !catalog.querySelector(".product-priced:not([hidden])");
  inquiryTitle.hidden = !catalog.querySelector(".product-inquiry:not([hidden])");
  flowerToggle.hidden = category !== "todo" && category !== "botanica";
}

for (const button of filters) {
  button.addEventListener("click", () => filterCatalog(button.dataset.filter));
}

for (const link of document.querySelectorAll("[data-category-link]")) {
  link.addEventListener("click", () => filterCatalog(link.dataset.categoryLink));
}

flowerToggle.addEventListener("click", () => {
  showAllFlowers = !showAllFlowers;
  if (showAllFlowers && !catalog.querySelector("[data-extra-flower]")) {
    const firstOtherProduct = catalog.querySelector(".product:not(.floral-product)");
    catalog.insertBefore(extraFlowers.content.cloneNode(true), firstOtherProduct);
    watchPhotos(catalog);
  }
  flowerToggle.setAttribute("aria-expanded", String(showAllFlowers));
  flowerToggle.textContent = showAllFlowers ? "Ver menos ramos" : "Ver los 13 ramos";
  filterCatalog(catalogCategory);
});

function revealCatalogAnchor() {
  if (location.hash === "#tortas" && cakes.hidden) filterCatalog("pasteleria");
  if (location.hash === "#ramos-y-arreglos") filterCatalog("botanica");
  if (location.hash === "#box-de-regalo" && box.hidden) filterCatalog("combos");
}
document.querySelector(".hero-photo a").addEventListener("click", () => {
  if (box.hidden) filterCatalog("combos");
});
window.addEventListener("hashchange", revealCatalogAnchor);
revealCatalogAnchor();

const photoDialog = document.querySelector(".photo-dialog");
const dialogPhoto = photoDialog.querySelector("img");
const closePhoto = photoDialog.querySelector("button");
document.querySelector("#catalogo").addEventListener("click", event => {
  const link = event.target.closest("a[data-photo]");
  if (!link || typeof photoDialog.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  dialogPhoto.alt = link.dataset.photo;
  dialogPhoto.src = link.href;
  photoDialog.showModal();
});
closePhoto.addEventListener("click", () => photoDialog.close());

const form = document.querySelector("#inquiry");
const {product, quantity, date, location: town, otherLocation} = form.elements;
const otherLocationLabel = document.querySelector("#other-location");
const preview = document.querySelector("#message-preview");
const messageText = document.querySelector("#message-text");
const messageLink = document.querySelector("#message-link");
const colorOptions = document.querySelector("#elegir-colores");
let chosenColors = "";

const buenosAiresDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Argentina/Buenos_Aires",
  year: "numeric", month: "2-digit", day: "2-digit"
});
function updateEarliestDate() {
  const parts = Object.fromEntries(buenosAiresDate.formatToParts(new Date()).map(({type, value}) => [type, value]));
  const minimum = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) + 3));
  date.min = minimum.toISOString().slice(0, 10);
}
date.addEventListener("focus", updateEarliestDate);
window.addEventListener("pageshow", updateEarliestDate);
updateEarliestDate();

function updateLocalityField() {
  const isOther = town.value === "otra";
  otherLocationLabel.hidden = !isOther;
  otherLocation.required = isOther;
  otherLocation.disabled = !isOther;
}
town.addEventListener("change", updateLocalityField);
window.addEventListener("pageshow", updateLocalityField);
updateLocalityField();

form.addEventListener("input", event => {
  if (!colorOptions.contains(event.target)) preview.hidden = true;
});

form.addEventListener("submit", event => {
  event.preventDefault();
  updateEarliestDate();
  product.value = product.value.trim();
  if (!otherLocation.disabled) otherLocation.value = otherLocation.value.trim();
  if (!form.reportValidity()) return;

  const locality = town.value === "otra" ? otherLocation.value : town.value;
  const deliveryDate = date.value.split("-").reverse().join("/");
  const message = [
    "Hola, lo vi en la web: quiero armar un regalo.",
    "Producto: " + product.value,
    "Cantidad: " + quantity.value,
    "Para el día: " + deliveryDate,
    "Localidad: " + locality,
    chosenColors && "Colores elegidos: " + chosenColors
  ].filter(Boolean).join("\n");

  messageText.textContent = message;
  messageLink.href = chatLink(message);
  preview.hidden = false;
  messageLink.focus();
});

const colorTones = [
  ["amarillo", "#ecc841", "#f8ecac", "#bc8905"],
  ["amarillo verdoso", "#afbd4c", "#e4eab2", "#788922"],
  ["verde", "#5d934a", "#c3dfb6", "#345a28"],
  ["verde azulado", "#328d80", "#b8e3d8", "#165b50"],
  ["azul", "#5065bc", "#c3cef4", "#293e92"],
  ["azul violáceo", "#6251a4", "#d1c8ef", "#403070"],
  ["violeta", "#74469c", "#dbc6ee", "#502771"],
  ["rosa", "#c65791", "#f2c4dd", "#9e2862"],
  ["rojo", "#c14b4c", "#f2bfc0", "#9c252b"],
  ["rojo anaranjado", "#d66849", "#f4c9b9", "#a63e26"],
  ["naranja", "#df8840", "#f8d5b0", "#ad4a0d"],
  ["amarillo anaranjado", "#efae43", "#f9dfad", "#b56c11"]
];
const colorWheel = document.querySelector("#color-wheel");
const colorName = document.querySelector("#color-name");
const colorMode = document.querySelector("#color-mode");
const colorSamples = document.querySelector("#color-samples");
const colorStatus = document.querySelector("#color-status");
const colorApply = document.querySelector("#color-apply");
const colorRemove = document.querySelector("#color-remove");
const formatColors = new Intl.ListFormat("es-AR");
let suggestedColors = [];

function wheelPoint(angle, radius) {
  const radians = angle * Math.PI / 180;
  return [120 + radius * Math.cos(radians), 120 + radius * Math.sin(radians)].join(" ");
}

const sectors = colorTones.map(([name, swatch], index) => {
  const start = index * 30 - 105;
  const end = start + 30;
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", [
    "M", wheelPoint(start, 112), "A 112 112 0 0 1", wheelPoint(end, 112),
    "L", wheelPoint(end, 62), "A 62 62 0 0 0", wheelPoint(start, 62), "Z"
  ].join(" "));
  path.setAttribute("fill", swatch);
  const title = document.createElementNS(path.namespaceURI, "title");
  title.textContent = name;
  path.append(title);
  path.addEventListener("click", () => {
    colorName.value = String(index);
    renderCombination();
  });
  colorWheel.append(path);
  const option = document.createElement("option");
  option.value = String(index);
  option.textContent = name;
  colorName.append(option);
  return path;
});

function renderCombination() {
  const index = Number(colorName.value);
  const [name, middle, light, intense] = colorTones[index];
  const tone = offset => colorTones[(index + offset + colorTones.length) % colorTones.length];
  const selected = sectors[index];
  sectors.forEach(path => path.classList.toggle("is-selected", path === selected));
  colorWheel.append(selected);
  document.querySelector("#color-wheel-label").textContent = name;
  const combinations = {
    similar: [tone(0), tone(-1), tone(1)],
    contrast: [tone(0), tone(6), ["marfil", "#faf5e9"]],
    single: [[name + " claro", light], [name + " medio", middle], [name + " intenso", intense]]
  };
  const combination = combinations[colorMode.value];
  colorSamples.replaceChildren(...combination.map(([label, hex]) => {
    const item = document.createElement("li");
    const swatch = document.createElement("span");
    swatch.style.backgroundColor = hex;
    swatch.setAttribute("aria-hidden", "true");
    item.append(swatch, label);
    return item;
  }));
  suggestedColors = combination.map(([label]) => label);
}

colorApply.addEventListener("click", () => {
  chosenColors = formatColors.format(suggestedColors);
  colorStatus.textContent = "Colores añadidos: " + chosenColors + ".";
  colorRemove.hidden = false;
  preview.hidden = true;
  colorOptions.open = false;
  colorOptions.querySelector("summary").focus();
});
colorRemove.addEventListener("click", () => {
  chosenColors = "";
  colorStatus.textContent = "Quitaste los colores del pedido.";
  colorOptions.querySelector("summary").focus();
  colorRemove.hidden = true;
  preview.hidden = true;
});

function openColorAnchor() {
  if (location.hash === "#elegir-colores") colorOptions.open = true;
}
document.querySelector('a[href="#elegir-colores"]').addEventListener("click", () => {
  colorOptions.open = true;
});
window.addEventListener("hashchange", openColorAnchor);
openColorAnchor();
colorName.addEventListener("change", renderCombination);
colorMode.addEventListener("change", renderCombination);
renderCombination();
