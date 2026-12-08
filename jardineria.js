(() => {
  // Sin precio aprobado, dejar la variante sin "price" o usar {mode: "quote"}.
  // Precio fijo: {mode: "fixed", amount: 1000, updated: "AAAA-MM-DD"}.
  // Rango: {mode: "range", min: 1000, max: 1500, updated: "AAAA-MM-DD"}.
  const salesPrice = (amount, updated = "2026-11-29") => ({mode: "fixed", amount, updated});
  const photoOf = (file, alt, caption = "Imagen ilustrativa") => ({
    src: `assets/jardineria/${file}`, alt, caption,
  });

  const catalog = [
    {
      id: "jardineria-sustratos",
      title: "Tierra, sustratos y enmiendas",
      products: [
        {
          name: "Tierra fértil Terrafértil Jardín",
          photo: photoOf("tierra-terrafertil-jardin-50-l.webp", "Bolsa de tierra Terrafértil Jardín"),
          variants: [{presentation: "bolsa de 50 L", unit: "bolsa"}],
        },
        {
          name: "Humus de lombriz Terrafértil",
          photo: photoOf("humus-terrafertil-50-l.png", "Bolsa de humus de lombriz Terrafértil"),
          variants: [{presentation: "bolsa de 50 L", unit: "bolsa", price: salesPrice(25833.33)}],
        },
        {
          name: "Sustrato Lapacha",
          photo: photoOf("sustrato-la-pacha-80-l.webp", "Bolsa de sustrato La Pacha"),
          variants: [{presentation: "bolsa de 80 L", unit: "bolsa", price: salesPrice(45000)}],
        },
        {name: "Compost para siembra y repique", variants: [{presentation: "bolsa de 80 L", unit: "bolsa", price: salesPrice(30311.46)}]},
        {
          name: "Perlita",
          variants: [
            {presentation: "bolsa de 25 L", unit: "bolsa", photo: photoOf("perlita-25-l.webp", "Bolsa de perlita de 25 L")},
            {presentation: "bolsa de 125 L", unit: "bolsa", photo: photoOf("perlita-125-l.jpg", "Bolsa de perlita de 125 L")},
          ],
        },
      ],
    },
    {
      id: "jardineria-plantas",
      title: "Plantas y plantines",
      note: "Consultá disponibilidad antes de pedir. Cotizamos por cajón o por unidad, según la especie y el pedido.",
      products: [
        {
          name: "Erica y Cuphea",
          photo: photoOf("erica-cuphea.jpg", "Cuphea en flor", "Imagen ilustrativa de Cuphea"),
          variants: [
            {name: "Erica", presentation: "cajón de 15 plantas", unit: "cajón", price: salesPrice(30000)},
            {name: "Erica", presentation: "planta individual", unit: "unidad", price: salesPrice(2000)},
            {name: "Cuphea", presentation: "planta individual", unit: "unidad", price: salesPrice(2000)},
            {name: "Cuphea", presentation: "cajón", unit: "cajón", note: "Cantidad de plantas por cajón a confirmar."},
          ],
        },
        {
          name: "Rayito de sol",
          photo: photoOf("rayito-de-sol.png", "Rayito de sol en flor"),
          variants: [
            {presentation: "cajón de 24 plantas", unit: "cajón", price: salesPrice(36666.67)},
            {presentation: "planta individual", unit: "unidad", price: salesPrice(1527.78)},
          ],
        },
        {
          name: "Clavelinas y margaritas",
          variants: [
            {name: "Clavelinas", presentation: "planta individual", unit: "unidad", price: salesPrice(1388.89), photo: photoOf("clavelina.webp", "Clavelina en flor")},
            {name: "Clavelinas", presentation: "lote", unit: "lote", photo: photoOf("clavelina.webp", "Clavelina en flor")},
            {name: "Margaritas", presentation: "planta individual", unit: "unidad", price: salesPrice(2111.11), photo: photoOf("margarita.jpg", "Margaritas en flor")},
            {name: "Margaritas", presentation: "lote", unit: "lote", photo: photoOf("margarita.jpg", "Margaritas en flor")},
          ],
        },
        {
          name: "Dietes",
          photo: photoOf("dietes-3-l.webp", "Planta de dietes"),
          variants: [
            {presentation: "lote de macetas de 3 L", unit: "lote"},
            {presentation: "maceta de 3 L", unit: "unidad"},
          ],
        },
        {
          name: "Agapanto violeta",
          photo: photoOf("agapanto-violeta-3-l.webp", "Planta de agapanto violeta"),
          variants: [
            {presentation: "pack de 5 macetas de 3 L", unit: "pack"},
            {presentation: "maceta de 3 L", unit: "unidad"},
          ],
        },
      ],
    },
    {
      id: "jardineria-macetas",
      title: "Macetas y cajones",
      products: [
        {
          name: "Macetas sopladas",
          variants: [
            {presentation: "maceta de 3 L", unit: "unidad", note: "Presentación de referencia: pack de 100.", photo: photoOf("maceta-soplada-3-l.jpg", "Maceta soplada de 3 L")},
            {presentation: "maceta de 5 L", unit: "unidad", photo: photoOf("maceta-soplada-5-l.jpg", "Maceta soplada de 5 L")},
          ],
        },
        {
          name: "Cajón de madera para jardinería",
          photo: photoOf("cajon-de-madera.jpg", "Cajón de madera para jardinería"),
          variants: [{presentation: "unidad", unit: "unidad", price: salesPrice(3333.33)}],
        },
      ],
    },
    {
      id: "jardineria-granel",
      title: "Césped y tierra a granel",
      products: [
        {
          name: "Grama bahiana",
          photo: photoOf("grama-bahiana.jpg", "Césped instalado"),
          variants: [{presentation: "césped por m²", unit: "m²"}],
        },
        {
          name: "Tierra a granel",
          note: "Para cotizar, indicá el volumen, la localidad y las condiciones de descarga.",
          variants: [
            {name: "Tierra negra", presentation: "a granel por m³", unit: "m³", photo: photoOf("tierra-negra-a-granel.jpg", "Tierra negra a granel")},
            {name: "Tierra con compost", presentation: "a granel por m³", unit: "m³", photo: photoOf("tierra-con-compost-a-granel.jpg", "Tierra con compost a granel")},
          ],
        },
      ],
    },
  ];

  const section = document.querySelector("#jardineria-profesional");
  const currency = new Intl.NumberFormat("es-AR", {
    style: "currency", currency: "ARS", minimumFractionDigits: 0, maximumFractionDigits: 2,
  });
  const dateFormat = new Intl.DateTimeFormat("es-AR", {dateStyle: "long", timeZone: "UTC"});
  const quantityFormat = new Intl.NumberFormat("es-AR", {maximumFractionDigits: 2});
  const quoteFields = "Cantidad:\nLocalidad de entrega:\nFecha aproximada:";

  function element(tag, text = "", className = "") {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  }

  function approvedPrice(variant) {
    const price = variant.price;
    if (!price || price.mode === "quote") return null;

    const updated = new Date(`${price.updated}T00:00:00Z`);
    if (Number.isNaN(+updated) || updated.toISOString().slice(0, 10) !== price.updated) return null;
    if (price.mode === "fixed" && Number.isFinite(price.amount) && price.amount > 0) return price;
    if (price.mode === "range" && Number.isFinite(price.min) && Number.isFinite(price.max) &&
        price.min > 0 && price.max > price.min) return price;
    return null;
  }

  function priceContent(variant) {
    const price = approvedPrice(variant);
    if (!price) return ["Cotizar"];

    const description = price.mode === "fixed"
      ? `Precio orientativo · ${currency.format(price.amount)} por ${variant.presentation}`
      : `Rango orientativo · ${currency.format(price.min)} a ${currency.format(price.max)} por ${variant.presentation}`;
    const updated = new Date(`${price.updated}T00:00:00Z`);
    const date = element("time", `Actualizado el ${dateFormat.format(updated)}`);
    date.dateTime = price.updated;
    return [description, date];
  }

  const selectionName = (product, variant) => `${variant.name ?? product.name} (${variant.presentation})`;
  const available = new Map(catalog.flatMap(group => group.products.flatMap(product =>
    product.variants.map(variant => [selectionName(product, variant), variant])
  )));
  const cart = new Map();
  const storageKey = "food-in-jardineria-cotizacion";
  const dialog = section.querySelector(".gardening-list");
  const openList = section.querySelector("[data-gardening-list]");
  const items = dialog.querySelector("[data-gardening-items]");
  const footer = dialog.querySelector(".gardening-list-footer");
  const empty = dialog.querySelector("[data-gardening-empty]");
  const subtotal = dialog.querySelector("[data-gardening-subtotal]");
  const pending = dialog.querySelector("[data-gardening-pending]");
  const sendList = dialog.querySelector("[data-gardening-send]");
  const live = section.querySelector(".gardening-live");

  const quantityStep = variant => ["m²", "m³"].includes(variant.unit) ? 0.01 : 1;

  function validQuantity(quantity, variant) {
    return Number.isFinite(quantity) && quantity > 0 && (
      quantityStep(variant) === 1 ? Number.isSafeInteger(quantity) :
        Number.isSafeInteger(Math.round(quantity * 100)) && quantity === Math.round(quantity * 100) / 100
    );
  }

  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "{}");
    for (const [name, quantity] of Object.entries(saved ?? {})) {
      const variant = available.get(name);
      if (variant && validQuantity(quantity, variant)) cart.set(name, quantity);
    }
  } catch {
    // The list still works when browser storage is unavailable.
  }

  function updateList() {
    const size = cart.size;
    openList.textContent = `Mi lista (${size})`;
    empty.hidden = size > 0;
    footer.hidden = size === 0;

    let cents = 0;
    let waiting = 0;
    const lines = [];
    for (const [name, quantity] of cart) {
      const variant = available.get(name);
      const price = approvedPrice(variant);
      if (price?.mode === "fixed") cents += Math.round(Math.round(price.amount * 100) * quantity);
      else waiting += 1;
      lines.push(`• ${name} · Cantidad: ${quantityFormat.format(quantity)}`);
    }

    subtotal.hidden = waiting === size;
    subtotal.textContent = `Subtotal orientativo de artículos con precio: ${currency.format(cents / 100)}`;
    pending.hidden = waiting === 0;
    pending.textContent = waiting === 1 ? "1 artículo pendiente de cotización." :
      `${waiting} artículos pendientes de cotización.`;

    sendList.href = chatLink([
      "Hola, Food In. Quisiera cotizar este pedido de jardinería.",
      "",
      ...lines,
      "",
      "Localidad de entrega:",
      "Fecha aproximada:",
      "Aclaraciones:",
    ].join("\n"));

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(cart)));
    } catch {
      // Keep using the in-memory list if saving is unavailable.
    }
  }

  function renderItems() {
    const rows = [];
    for (const [name, quantity] of cart) {
      const variant = available.get(name);
      const row = element("li", "", "gardening-line");
      const heading = element("strong", name);
      const controls = element("div", "", "gardening-line-controls");
      const label = element("label", "Cantidad");
      const input = element("input");
      input.type = "number";
      input.step = input.min = String(quantityStep(variant));
      input.value = String(quantity);
      input.setAttribute("aria-label", `Cantidad de ${name}`);
      input.addEventListener("input", () => {
        if (!validQuantity(input.valueAsNumber, variant)) return;
        cart.set(name, input.valueAsNumber);
        updateList();
      });
      input.addEventListener("change", () => {
        input.value = String(cart.get(name));
      });
      const remove = element("button", "Quitar", "text-link gardening-remove");
      remove.type = "button";
      remove.setAttribute("aria-label", `Quitar ${name}`);
      remove.addEventListener("click", () => {
        const index = [...items.children].indexOf(row);
        cart.delete(name);
        row.remove();
        updateList();
        const next = items.children[index] ?? items.lastElementChild;
        (next?.querySelector(".gardening-remove") ?? dialog.querySelector("button")).focus();
      });
      label.append(input);
      controls.append(label, remove);
      row.append(heading, controls);
      rows.push(row);
    }
    items.replaceChildren(...rows);
  }

  openList.addEventListener("click", () => {
    renderItems();
    dialog.showModal();
  });

  function productCard(product) {
    const card = element("article", "", "gardening-card");
    const photo = element("figure");
    const image = element("img");
    image.loading = "lazy";
    image.decoding = "async";
    const caption = element("figcaption");
    photo.append(image, caption);
    card.append(photo, element("h4", product.name), element("p", "Por encargo", "gardening-status"));

    const variantSelect = element("select");
    if (product.variants.length > 1) {
      product.variants.forEach((variant, index) => {
        const label = variant.name ? `${variant.name} · ${variant.presentation}` : variant.presentation;
        variantSelect.add(new Option(label, index));
      });
      const label = element("label", "Elegí una variante");
      label.append(variantSelect);
      card.append(label);
    }

    const variantDetails = element("div");
    const presentation = element("p");
    const unit = element("p");
    const details = element("p");
    variantDetails.append(presentation, unit, details);
    const quote = element("div", "", "gardening-quote");
    const price = element("p");
    const button = element("button", "Agregar a mi lista", "button");
    button.type = "button";
    let feedbackTimer;
    button.addEventListener("click", () => {
      const variant = product.variants[Number(variantSelect.value || 0)];
      const name = selectionName(product, variant);
      const quantity = Math.round(((cart.get(name) ?? 0) + 1) * 100) / 100;
      if (!validQuantity(quantity, variant)) return;
      cart.set(name, quantity);
      updateList();
      live.textContent = `${name} en tu lista. Cantidad: ${quantityFormat.format(quantity)}.`;
      button.textContent = "Agregado a mi lista";
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => { button.textContent = "Agregar a mi lista"; }, 1200);
    });
    quote.append(price, button);
    card.append(variantDetails, quote);

    function showVariant(index) {
      const variant = product.variants[index];
      const picture = variant.photo ?? product.photo;
      photo.hidden = !picture;
      if (picture) {
        image.alt = picture.alt;
        image.src = picture.src;
        caption.textContent = picture.caption;
      }

      presentation.textContent = `Presentación: ${variant.presentation}`;
      unit.textContent = `Unidad de cotización: ${variant.unit}`;
      details.textContent = variant.note ?? product.note ?? "";
      details.hidden = !details.textContent;
      price.replaceChildren(...priceContent(variant));

      button.setAttribute("aria-label", `Agregar a mi lista: ${selectionName(product, variant)}`);
    }

    variantSelect.addEventListener("change", () => showVariant(Number(variantSelect.value)));
    showVariant(0);
    return card;
  }

  const menu = section.querySelector(".gardening-nav");
  const groups = section.querySelector("#gardening-catalog");
  for (const group of catalog) {
    const link = element("a", group.title, "catalog-link");
    link.href = `#${group.id}`;
    menu.append(link);

    const groupSection = element("section", "", "gardening-group");
    groupSection.id = group.id;
    const heading = element("h3", group.title);
    const grid = element("div", "", "gardening-grid");
    grid.append(...group.products.map(productCard));
    groupSection.append(heading);
    if (group.note) groupSection.append(element("p", group.note, "gardening-group-note"));
    groupSection.append(grid);
    groups.append(groupSection);
  }

  updateList();
  section.querySelector(".gardening-toolbar").hidden = false;
  section.querySelector("[data-gardening-other]").href = chatLink(
    `Hola, Food In. Quisiera consultar por un insumo que no veo en el catálogo.\nInsumo y presentación:\n${quoteFields}`
  );
})();
