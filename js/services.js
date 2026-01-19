const statusEl = document.getElementById("status");
const gridEl = document.getElementById("servicesGrid");

const totalEl = document.getElementById("totalServices");
const withImagesEl = document.getElementById("withImages");
const categoriesEl = document.getElementById("categoriesFound");

const filterSelect = document.getElementById("filterSelect");

let allServices = [];

function showStatus(message, type = "info") {
  // type: info | success | warning | danger
  statusEl.className = `alert alert-${type}`;
  statusEl.textContent = message; // safe DOM update
  statusEl.classList.remove("d-none");
}

function hideStatus() {
  statusEl.classList.add("d-none");
  statusEl.textContent = "";
}

function serviceCard(service) {
  const col = document.createElement("div");
  col.className = "col-12 col-md-6 col-lg-4";

  const card = document.createElement("div");
  card.className = "card shadow-sm h-100";

  // Image (optional)
  //if (service.image_url) {
  //const img = document.createElement("img");
  //img.className = "service-img card-img-top";
  //img.alt = service.name ? `${service.name} image` : "Service image";
  //img.src = service.image_url;
  //card.appendChild(img);
  //}

  const img = document.createElement("img");
  img.className = "service-img card-img-top";
  img.alt = service.name ? `${service.name} image` : "Service image";

  // Use Supabase image if provided, otherwise placeholder
  img.src =
    service.image_url && service.image_url.trim() !== ""
      ? service.image_url
      : "https://placehold.co/600x400?text=Codex+Service";

  if (service.name === "Contact CodeX Academy today!") {
    img.classList.add("smaller-image");
  }

  card.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";

  const name = document.createElement("h2");
  name.className = "h5 fw-semibold";
  name.textContent = service.name || "Untitled Service";

  const desc = document.createElement("p");
  desc.className = "text-muted mb-3";
  desc.textContent = service.description || "No description provided.";

  const metaWrap = document.createElement("div");
  metaWrap.className = "d-flex justify-content-between align-items-center";

  //const category = document.createElement("span");
  //category.className = "badge text-bg-secondary";
  //category.textContent = normalizeCategory(service.category);

  // Make category clickable and send to contact page

  const category = document.createElement("a");
  category.className = "badge text-bg-secondary text-decoration-none";
  category.textContent = normalizeCategory(service.category);
  category.href = "./contact.html";
  category.title = "Contact Codex Academy to learn more";

  const price = document.createElement("span");
  price.className = "small fw-semibold";
  price.textContent = service.price_range || "Contact for pricing";

  metaWrap.appendChild(category);
  metaWrap.appendChild(price);

  body.appendChild(name);
  body.appendChild(desc);
  body.appendChild(metaWrap);

  card.appendChild(body);
  col.appendChild(card);

  return col;
}

function renderServices(list) {
  gridEl.innerHTML = ""; // clearing is safe here because we are rebuilding with safe nodes

  // Data transform requirement: map -> create cards
  const cards = list.map(serviceCard);
  cards.forEach((node) => gridEl.appendChild(node));
}

function renderSummary(list) {
  totalEl.textContent = String(list.length);

  // small summary: count with images
  const withImages = list.filter((s) => Boolean(s.image_url)).length;
  withImagesEl.textContent = String(withImages);

  // categories found: set of categories
  const cats = new Set(list.map((s) => normalizeCategory(s.category)));
  categoriesEl.textContent = String(cats.size);
}

function applyFilter() {
  const selected = filterSelect.value;

  if (selected === "all") {
    renderSummary(allServices);
    renderServices(allServices);
    showStatus("✅ Showing all services.", "success");
    return;
  }

  const filtered = allServices.filter(
    (s) => normalizeCategory(s.category) === selected,
  );

  renderSummary(filtered);
  renderServices(filtered);

  if (filtered.length === 0) {
    showStatus("No services found for that category.", "warning");
  } else {
    showStatus(`✅ Showing ${filtered.length} service(s).`, "success");
  }
}

function normalizeCategory(value) {
  const v = String(value || "")
    .trim()
    .toLowerCase();
  if (!v) return "courses";

  // Map common/old categories to proposal categories
  if (v === "web") return "courses";
  if (v === "branding") return "admissions";
  if (v === "seo") return "careers";

  // Allow friendly variants
  if (v.includes("career")) return "careers";
  if (v.includes("admission")) return "admissions";
  if (v.includes("support")) return "support";
  if (v.includes("partner")) return "partners";
  if (v.includes("course") || v.includes("program")) return "courses";

  return v;
}

async function loadServices() {
  try {
    hideStatus();
    showStatus("Loading services from Supabase…", "info");

    // Query selects fields and orders by id
    const url = `${SUPABASE_REST}/services?select=id,name,description,price_range,category,image_url&order=id.asc`;

    const res = await fetch(url, {
      method: "GET",
      headers: supabaseHeaders(),
    });

    if (!res.ok) {
      const text = await res.text();
      showStatus(
        `Error fetching services: ${res.status} ${res.statusText}`,
        "danger",
      );
      console.error("Services fetch failed:", text);
      return;
    }

    const data = await res.json();
    allServices = Array.isArray(data) ? data : [];

    showStatus("✅ Services loaded successfully.", "success");
    renderSummary(allServices);
    applyFilter(); // initial render respects filter
  } catch (err) {
    showStatus("Unexpected error loading services. Check console.", "danger");
    console.error(err);
  }
}

filterSelect.addEventListener("change", applyFilter);

loadServices();
