(function () {
  "use strict";

  var STORAGE_KEY = "traveloa.land.v2";
  var memoryState = null;
  var photos = ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85"];

  function seedListings() {
    return [
      { id: "plot-vaishali", title: "A calm corner in Vaishali Extension", locality: "Vaishali Extension", city: "Jaipur", type: "Residential", area: 200, price: 7800000, road: "Road access", note: "A residential plot in Vaishali Extension, Jaipur.", image: photos[0], status: "approved", createdAt: "2026-12-25T09:00:00.000Z" },
      { id: "plot-ajmer-road", title: "Room to grow on Ajmer Road", locality: "Mahapura · Ajmer Road", city: "Jaipur", type: "Residential", area: 300, price: 10500000, road: "Road access details available", note: "A spacious residential plot near Ajmer Road.", image: photos[1], status: "approved", createdAt: "2026-12-25T09:00:00.000Z" },
      { id: "plot-jagatpura", title: "A residential address in Jagatpura", locality: "Jagatpura", city: "Jaipur", type: "Residential", area: 150, price: 6500000, road: "Road access", note: "A residential plot in Jagatpura, Jaipur.", image: photos[2], status: "approved", createdAt: "2026-12-25T09:00:00.000Z" },
      { id: "plot-sanganer", title: "Open skies near Sanganer", locality: "Sanganer · Tonk Road", city: "Jaipur", type: "Commercial", area: 240, price: 8200000, road: "Road access details available", note: "Commercial land near Sanganer and Tonk Road.", image: photos[3], status: "approved", createdAt: "2026-12-25T09:00:00.000Z" },
      { id: "plot-sirsi-road", title: "A little more space on Sirsi Road", locality: "Sirsi Road", city: "Jaipur", type: "Residential", area: 180, price: 5400000, road: "Road access", note: "A residential plot on Sirsi Road, Jaipur.", image: photos[4], status: "approved", createdAt: "2026-12-25T09:00:00.000Z" },
      { id: "plot-amber-road", title: "Corner plot near Amber Road", locality: "Kukas · Amber Road", city: "Jaipur", type: "Residential", area: 210, price: 7200000, road: "Access details to confirm", note: "Residential land near Amber Road.", image: photos[5], status: "pending_review", createdAt: "2026-12-24T10:30:00.000Z" },
      { id: "plot-sitapura", title: "Commercial site at Sitapura", locality: "Sitapura", city: "Jaipur", type: "Commercial", area: 350, price: 14500000, road: "Access details to confirm", note: "Commercial land in Sitapura.", image: photos[6], status: "pending_review", createdAt: "2026-12-23T08:10:00.000Z" },
      { id: "plot-ring-road", title: "Plot near the ring road", locality: "Ajmer Road", city: "Jaipur", type: "Residential", area: 175, price: 6100000, road: "Not specified", note: "Residential land near Ajmer Road.", image: photos[7], status: "on_hold", createdAt: "2026-12-22T11:45:00.000Z" },
      { id: "plot-south-jaipur", title: "Land in South Jaipur", locality: "South Jaipur", city: "Jaipur", type: "Agricultural", area: 500, price: 9000000, road: "Access details to confirm", note: "Agricultural land in South Jaipur.", image: photos[8], status: "rejected", createdAt: "2026-12-21T14:20:00.000Z" }
    ];
  }

  function initialState() {
    return { listings: seedListings(), visits: [] };
  }

  function saveState(state) {
    memoryState = state;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      return false;
    }
  }

  function loadState() {
    if (memoryState) return memoryState;
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.listings) && Array.isArray(parsed.visits)) {
          memoryState = parsed;
          return memoryState;
        }
      }
    } catch (error) {
      // Start with the listings available to this page.
    }
    memoryState = initialState();
    saveState(memoryState);
    return memoryState;
  }

  function money(value) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value) || 0);
  }

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createCard(listing) {
    var article = make("article", "plot-card");
    var link = make("a", "plot-card-link");
    link.href = "/land/" + encodeURIComponent(listing.id);
    link.setAttribute("aria-label", listing.title + " plot details");

    var media = make("div", "plot-media");
    var image = make("img", "plot-photo");
    image.src = listing.image || photos[0];
    image.alt = listing.title + " land";
    image.loading = "lazy";
    image.decoding = "async";
    media.appendChild(image);
    var favorite = make("span", "plot-heart");
    favorite.innerHTML = '<i class="fa-regular fa-heart" aria-hidden="true"></i>';
    media.appendChild(favorite);
    link.appendChild(media);

    var content = make("div", "card-content");
    var overline = make("div", "card-overline");
    overline.appendChild(make("span", "", listing.type + " land"));
    content.appendChild(overline);
    content.appendChild(make("h3", "card-title", listing.title));
    content.appendChild(make("p", "card-locality", listing.locality + ", " + listing.city));

    var bottom = make("div", "card-bottom");
    var priceArea = make("div", "card-price-group");
    priceArea.appendChild(make("strong", "card-price", money(listing.price)));
    priceArea.appendChild(make("span", "card-area", listing.area + " sq yd"));
    bottom.appendChild(priceArea);
    bottom.appendChild(make("span", "card-link", "↗"));
    content.appendChild(bottom);
    link.appendChild(content);
    article.appendChild(link);
    return article;
  }

  function setupBrowse() {
    var grid = document.querySelector("[data-listing-grid]");
    if (!grid) return;
    var form = document.querySelector("[data-land-filters]");
    var queryInput = document.querySelector("[data-land-search-input]");
    var count = document.querySelector("[data-listing-count]");
    var empty = document.querySelector("[data-empty-state]");
    var params = new URLSearchParams(window.location.search);
    if (queryInput) queryInput.value = params.get("q") || "";

    function render() {
      var query = String(queryInput ? queryInput.value : "").trim().toLowerCase();
      var city = form.elements.city.value;
      var type = form.elements.type.value;
      var maxPrice = form.elements.maxPrice.value;
      var available = loadState().listings.filter(function (listing) {
        return listing.status === "approved";
      });
      var results = available.filter(function (listing) {
        var searchText = (listing.title + " " + listing.locality + " " + listing.city).toLowerCase();
        return (!query || searchText.indexOf(query) !== -1) &&
          (city === "all" || listing.city === city) &&
          (type === "all" || listing.type === type) &&
          (maxPrice === "all" || Number(listing.price) <= Number(maxPrice));
      });
      grid.replaceChildren();
      results.forEach(function (listing) { grid.appendChild(createCard(listing)); });
      count.textContent = results.length + (results.length === 1 ? " plot" : " plots");
      empty.hidden = results.length !== 0;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      render();
    });
    form.addEventListener("change", render);
    if (queryInput) queryInput.addEventListener("input", render);
    Array.prototype.forEach.call(document.querySelectorAll("[data-land-type-shortcut]"), function (button) {
      button.addEventListener("click", function () {
        form.elements.type.value = button.getAttribute("data-land-type-shortcut");
        Array.prototype.forEach.call(document.querySelectorAll("[data-land-type-shortcut]"), function (other) {
          other.classList.toggle("active", other === button);
        });
        render();
      });
    });
    render();
  }

  function setupDetail() {
    var page = document.querySelector("[data-detail-id]");
    if (!page) return;
    var listingId = page.getAttribute("data-detail-id");
    var listing = loadState().listings.find(function (item) { return item.id === listingId; });
    if (!listing || listing.status !== "approved") {
      page.innerHTML = '<div class="not-found"><h1>Plot not available</h1><p>This listing may have been removed.</p><a href="/land">Back to plots →</a></div>';
      return;
    }

    document.querySelector("[data-detail-title]").textContent = listing.title;
    document.querySelector("[data-detail-location]").textContent = listing.locality + ", " + listing.city + ", Rajasthan";
    document.querySelector("[data-detail-price]").textContent = money(listing.price);
    document.querySelector("[data-detail-area]").textContent = listing.area + " sq yd";
    document.querySelector("[data-detail-type]").textContent = listing.type;
    document.querySelector("[data-detail-road]").textContent = listing.road || "Details available on request";
    document.querySelector("[data-detail-description]").textContent = listing.note || "";
    var detailImage = document.querySelector("[data-detail-image]");
    detailImage.src = listing.image || photos[0];
    detailImage.alt = listing.title + ", " + listing.locality;

    var dateInput = document.querySelector("#visit-date");
    var today = new Date();
    dateInput.min = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    var visitForm = document.querySelector("[data-visit-form]");
    var feedback = document.querySelector("[data-visit-feedback]");
    visitForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(visitForm);
      var state = loadState();
      state.visits.push({
        id: "visit-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        listingId: listing.id,
        date: formData.get("date"),
        window: formData.get("window"),
        createdAt: new Date().toISOString()
      });
      saveState(state);
      feedback.textContent = "Your preferred visit time has been saved.";
      visitForm.reset();
      dateInput.min = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    });
  }

  function setupSellerForm() {
    var form = document.querySelector("[data-seller-form]");
    if (!form) return;
    var success = document.querySelector("[data-submission-success]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var formData = new FormData(form);
      var listing = {
        id: "plot-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        title: String(formData.get("title") || "").trim(),
        city: String(formData.get("city") || "").trim(),
        locality: String(formData.get("locality") || "").trim(),
        type: String(formData.get("type") || "").trim(),
        area: Number(formData.get("area")),
        price: Number(formData.get("price")),
        road: String(formData.get("road") || "Not specified"),
        note: String(formData.get("note") || "").trim(),
        image: photos[Math.floor(Math.random() * photos.length)],
        status: "pending_review",
        createdAt: new Date().toISOString()
      };
      var state = loadState();
      state.listings.unshift(listing);
      saveState(state);
      success.hidden = false;
      success.textContent = "Your listing has been submitted for review.";
      form.reset();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  function setupStaff() {
    var list = document.querySelector("[data-review-list]");
    if (!list) return;
    var currentFilter = "pending_review";
    var labels = { pending_review: "Pending review", on_hold: "On hold", rejected: "Rejected", approved: "Approved" };
    var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-review-filter]"));
    var statContainer = document.querySelector("[data-review-stats]");
    var empty = document.querySelector("[data-review-empty]");

    function setStatus(id, status) {
      var state = loadState();
      var item = state.listings.find(function (listing) { return listing.id === id; });
      if (!item) return;
      item.status = status;
      item.reviewUpdatedAt = new Date().toISOString();
      if (status === "approved") item.publishedAt = item.reviewUpdatedAt;
      saveState(state);
      render();
    }

    function field(label, value) {
      var cell = make("div", "");
      cell.appendChild(make("span", "", label));
      cell.appendChild(make("b", "", value));
      return cell;
    }

    function renderCard(item) {
      var card = make("article", "review-card");
      var top = make("div", "review-card-top");
      var titleWrap = make("div", "");
      titleWrap.appendChild(make("h3", "review-title", item.title));
      titleWrap.appendChild(make("p", "review-subtitle", item.locality + ", " + item.city + " · Submitted " + new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })));
      top.appendChild(titleWrap);
      top.appendChild(make("span", "status-chip " + item.status, labels[item.status] || item.status));
      card.appendChild(top);

      var fields = make("div", "review-fields");
      fields.appendChild(field("Land type", item.type));
      fields.appendChild(field("Area", item.area + " sq yd"));
      fields.appendChild(field("Asking price", money(item.price)));
      fields.appendChild(field("Road access", item.road || "Not specified"));
      card.appendChild(fields);
      if (item.note) card.appendChild(make("p", "review-note", item.note));

      var actions = make("div", "review-actions");
      if (item.status === "pending_review" || item.status === "on_hold") {
        var approve = make("button", "review-action approve", "Approve listing");
        approve.type = "button";
        approve.addEventListener("click", function () { setStatus(item.id, "approved"); });
        actions.appendChild(approve);
        var hold = make("button", "review-action", item.status === "on_hold" ? "Return to review" : "Hold for details");
        hold.type = "button";
        hold.addEventListener("click", function () { setStatus(item.id, item.status === "on_hold" ? "pending_review" : "on_hold"); });
        actions.appendChild(hold);
        var reject = make("button", "review-action reject", "Reject listing");
        reject.type = "button";
        reject.addEventListener("click", function () { setStatus(item.id, "rejected"); });
        actions.appendChild(reject);
      } else if (item.status === "rejected") {
        var reopen = make("button", "review-action", "Return to review");
        reopen.type = "button";
        reopen.addEventListener("click", function () { setStatus(item.id, "pending_review"); });
        actions.appendChild(reopen);
      }
      card.appendChild(actions);
      return card;
    }

    function render() {
      var listings = loadState().listings;
      var counts = { pending_review: 0, on_hold: 0, rejected: 0, approved: 0 };
      listings.forEach(function (item) { if (counts[item.status] !== undefined) counts[item.status] += 1; });
      document.querySelector("[data-count-pending]").textContent = counts.pending_review;
      document.querySelector("[data-count-hold]").textContent = counts.on_hold;
      document.querySelector("[data-count-rejected]").textContent = counts.rejected;
      document.querySelector("[data-count-approved]").textContent = counts.approved;
      statContainer.replaceChildren();
      [
        ["Pending review", counts.pending_review],
        ["On hold", counts.on_hold],
        ["Rejected", counts.rejected],
        ["Approved listings", counts.approved]
      ].forEach(function (stat) {
        var box = make("div", "stat-card");
        box.appendChild(make("span", "", stat[0]));
        box.appendChild(make("strong", "", stat[1]));
        statContainer.appendChild(box);
      });
      tabs.forEach(function (tab) {
        var isActive = tab.getAttribute("data-review-filter") === currentFilter;
        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
      });
      var visible = listings.filter(function (item) { return item.status === currentFilter; });
      list.replaceChildren();
      visible.forEach(function (item) { list.appendChild(renderCard(item)); });
      empty.hidden = visible.length > 0;
    }

    tabs.forEach(function (tab) {
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(tab.classList.contains("active")));
      tab.addEventListener("click", function () {
        currentFilter = tab.getAttribute("data-review-filter");
        render();
      });
    });
    render();
  }

  setupBrowse();
  setupDetail();
  setupSellerForm();
  setupStaff();
})();
