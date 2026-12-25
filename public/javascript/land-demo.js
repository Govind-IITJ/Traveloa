(function () {
  "use strict";

  var STORAGE_KEY = "traveloa.landDemo.v1";
  var memoryState = null;
  var sampleDate = "25 Dec 2026";

  function seedListings() {
    return [
      { id: "sample-vaishali", title: "A calm corner in Vaishali Extension", locality: "Vaishali Extension", city: "Jaipur", type: "Residential", area: 200, price: 7800000, road: "Public road access (sample)", note: "A fictional residential plot close to everyday conveniences. Dimensions and access details are for illustration only.", status: "approved", createdAt: "2026-12-25T09:00:00.000Z", verificationDate: sampleDate, art: 0, isSample: true },
      { id: "sample-mahapura", title: "Room to grow on Ajmer Road", locality: "Mahapura · Ajmer Road", city: "Jaipur", type: "Residential", area: 300, price: 10500000, road: "Access details to confirm", note: "Illustrative plot description for the browse and detail experience. No property records were checked.", status: "approved", createdAt: "2026-12-25T09:00:00.000Z", verificationDate: sampleDate, art: 1, isSample: true },
      { id: "sample-jagatpura", title: "A residential address in Jagatpura", locality: "Jagatpura", city: "Jaipur", type: "Residential", area: 150, price: 6500000, road: "Public road access (sample)", note: "Sample copy only. Buyers should confirm land use, boundaries, access and title through their own qualified advisers.", status: "approved", createdAt: "2026-12-25T09:00:00.000Z", verificationDate: sampleDate, art: 2, isSample: true },
      { id: "sample-sanganer", title: "Open skies near Sanganer", locality: "Sanganer · Tonk Road", city: "Jaipur", type: "Commercial", area: 240, price: 8200000, road: "Access details to confirm", note: "A made-up commercial plot example used to show how land type and price could be presented.", status: "approved", createdAt: "2026-12-25T09:00:00.000Z", verificationDate: sampleDate, art: 3, isSample: true },
      { id: "sample-sirsi", title: "A little more space on Sirsi Road", locality: "Sirsi Road", city: "Jaipur", type: "Residential", area: 180, price: 5400000, road: "Public road access (sample)", note: "All site and pricing details are fictional and should not be relied on for a real purchase.", status: "approved", createdAt: "2026-12-25T09:00:00.000Z", verificationDate: sampleDate, art: 4, isSample: true },
      { id: "sample-pending-amber", title: "Corner plot near Amber Road", locality: "Kukas · Amber Road", city: "Jaipur", type: "Residential", area: 210, price: 7200000, road: "Not specified", note: "Demo seller note: paperwork and exact access still need to be discussed.", status: "pending_review", createdAt: "2026-12-24T10:30:00.000Z", verificationDate: sampleDate, art: 2, isSample: true },
      { id: "sample-pending-sitapura", title: "Commercial site at Sitapura", locality: "Sitapura", city: "Jaipur", type: "Commercial", area: 350, price: 14500000, road: "Access details to confirm", note: "Demo seller note: asks the review team to confirm permitted use and road access.", status: "pending_review", createdAt: "2026-12-23T08:10:00.000Z", verificationDate: sampleDate, art: 1, isSample: true },
      { id: "sample-hold", title: "Plot near the ring road (demo)", locality: "Ajmer Road", city: "Jaipur", type: "Residential", area: 175, price: 6100000, road: "Not specified", note: "Sample case placed on hold while more listing details are requested.", status: "on_hold", createdAt: "2026-12-22T11:45:00.000Z", verificationDate: sampleDate, art: 0, isSample: true },
      { id: "sample-rejected", title: "Unclear land use (demo case)", locality: "South Jaipur", city: "Jaipur", type: "Agricultural", area: 500, price: 9000000, road: "Access details to confirm", note: "Sample case rejected in the workflow because the fictional land-use details were incomplete.", status: "rejected", createdAt: "2026-12-21T14:20:00.000Z", verificationDate: sampleDate, art: 3, isSample: true }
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
      // Use a fresh in-memory state if browser storage is unavailable.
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

  function listingArt(artNo) {
    var art = make("div", "plot-art art-" + (Number(artNo) % 5));
    art.setAttribute("aria-hidden", "true");
    art.innerHTML = '<span class="art-kicker">JAIPUR · SAMPLE</span><span class="art-sun"></span><span class="art-hill"></span><span class="art-grid"></span><span class="art-road"></span><span class="art-illustration-note">Illustration · not a site photo</span>';
    return art;
  }

  function createCard(listing) {
    var article = make("article", "plot-card");
    var link = make("a", "plot-card-link");
    link.href = "/land/" + encodeURIComponent(listing.id);
    link.setAttribute("aria-label", listing.title + " plot details");
    var art = listingArt(listing.art);
    var badge = make("span", "card-status", "SAMPLE · NOT VERIFIED");
    art.appendChild(badge);
    link.appendChild(art);

    var content = make("div", "card-content");
    var overline = make("div", "card-overline");
    overline.appendChild(make("span", "", listing.type + " land"));
    overline.appendChild(make("span", "", "DEMO"));
    content.appendChild(overline);
    content.appendChild(make("h3", "card-title", listing.title));
    content.appendChild(make("p", "card-locality", listing.locality + ", " + listing.city));

    var bottom = make("div", "card-bottom");
    var priceArea = make("div", "");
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
    var count = document.querySelector("[data-listing-count]");
    var empty = document.querySelector("[data-empty-state]");

    function render() {
      var values = new FormData(form);
      var query = String(values.get("q") || "").trim().toLowerCase();
      var city = values.get("city");
      var type = values.get("type");
      var maxPrice = values.get("maxPrice");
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
    form.addEventListener("input", render);
    form.addEventListener("change", function () {
      var selectedType = form.elements.type.value;
      Array.prototype.forEach.call(document.querySelectorAll("[data-land-type-shortcut]"), function (button) {
        var shortcutType = button.getAttribute("data-land-type-shortcut");
        button.classList.toggle("active", shortcutType === selectedType);
      });
      render();
    });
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
    var state = loadState();
    var listing = state.listings.find(function (item) { return item.id === listingId; });
    var isPublic = listing && listing.status === "approved";
    if (!isPublic) {
      page.innerHTML = '<div class="not-found"><div class="eyebrow">PLOT NOT AVAILABLE</div><h1>This demo listing is not public.</h1><p>Only approved sample listings appear in the marketplace.</p><a href="/land">Return to browse plots →</a></div>';
      return;
    }

    document.querySelector("[data-detail-title]").textContent = listing.title;
    document.querySelector("[data-detail-location]").textContent = listing.locality + ", " + listing.city + ", Rajasthan";
    document.querySelector("[data-detail-price]").textContent = money(listing.price);
    document.querySelector("[data-detail-area]").textContent = listing.area + " sq yd";
    document.querySelector("[data-detail-type]").textContent = listing.type;
    document.querySelector("[data-detail-road]").textContent = listing.road || "Not specified";
    document.querySelector("[data-detail-description]").textContent = listing.note || "Sample listing details. More information would be added after seller follow-up and review.";
    document.querySelector("[data-detail-date]").textContent = listing.verificationDate || sampleDate;
    var art = document.querySelector("[data-detail-art]");
    art.classList.add("art-" + (Number(listing.art) % 5));
    var checks = [
      ["Seller identity", "Not reviewed in this demo"],
      ["Title chain / record of rights", "Not reviewed in this demo"],
      ["Encumbrance and claims", "Not reviewed in this demo"],
      ["Land use and approvals", "Not reviewed in this demo"],
      ["Boundary and on-site visit", "Not reviewed in this demo"]
    ];
    var list = document.querySelector("[data-check-list]");
    checks.forEach(function (item) {
      var row = make("div", "check-row");
      row.appendChild(make("span", "", item[0]));
      row.appendChild(make("strong", "", item[1]));
      list.appendChild(row);
    });

    var dateInput = document.querySelector("#visit-date");
    var today = new Date();
    dateInput.min = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    var visitForm = document.querySelector("[data-visit-form]");
    var feedback = document.querySelector("[data-visit-feedback]");
    visitForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(visitForm);
      var visit = {
        id: "visit-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        listingId: listing.id,
        date: formData.get("date"),
        window: formData.get("window"),
        createdAt: new Date().toISOString()
      };
      var updated = loadState();
      updated.visits.push(visit);
      var saved = saveState(updated);
      feedback.textContent = saved
        ? "Demo request saved in this browser. No person or team was notified, and no appointment is reserved."
        : "Browser storage is unavailable. Nothing was saved, and no person or team was notified.";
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
        id: "seller-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        title: String(formData.get("title") || "").trim(),
        city: String(formData.get("city") || "").replace(" (demo)", "").trim(),
        locality: String(formData.get("locality") || "").trim(),
        type: String(formData.get("type") || "").trim(),
        area: Number(formData.get("area")),
        price: Number(formData.get("price")),
        road: String(formData.get("road") || "Not specified"),
        note: String(formData.get("note") || "").trim() || "No public note added.",
        status: "pending_review",
        createdAt: new Date().toISOString(),
        verificationDate: sampleDate,
        art: Math.floor(Math.random() * 5),
        isSample: false
      };
      var state = loadState();
      state.listings.unshift(listing);
      var saved = saveState(state);
      if (!saved) {
        success.hidden = false;
        success.textContent = "Browser storage is unavailable. This submission was not saved.";
        return;
      }
      success.hidden = false;
      success.innerHTML = "";
      success.appendChild(make("strong", "", "Your demo listing is Pending review."));
      success.appendChild(document.createTextNode(" Reference: " + listing.id + ". It will not appear in Browse unless a staff demo action approves it. This was saved only in this browser; no team was notified."));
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
      fields.appendChild(field("LAND TYPE", item.type));
      fields.appendChild(field("AREA", item.area + " sq yd"));
      fields.appendChild(field("ASKING PRICE", money(item.price)));
      fields.appendChild(field("ROAD ACCESS", item.road || "Not specified"));
      card.appendChild(fields);
      card.appendChild(make("p", "review-note", item.note || "No public note added."));

      var actions = make("div", "review-actions");
      if (item.status === "pending_review" || item.status === "on_hold") {
        var approve = make("button", "review-action approve", "Approve & publish");
        approve.type = "button";
        approve.addEventListener("click", function () { setStatus(item.id, "approved"); });
        actions.appendChild(approve);
        var hold = make("button", "review-action", item.status === "on_hold" ? "Return to pending" : "Hold for details");
        hold.type = "button";
        hold.addEventListener("click", function () { setStatus(item.id, item.status === "on_hold" ? "pending_review" : "on_hold"); });
        actions.appendChild(hold);
        var reject = make("button", "review-action reject", "Reject");
        reject.type = "button";
        reject.addEventListener("click", function () { setStatus(item.id, "rejected"); });
        actions.appendChild(reject);
      } else if (item.status === "rejected") {
        var reopen = make("button", "review-action", "Return to pending");
        reopen.type = "button";
        reopen.addEventListener("click", function () { setStatus(item.id, "pending_review"); });
        actions.appendChild(reopen);
      } else {
        actions.appendChild(make("span", "review-note", "This sample is visible on Browse."));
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
        ["Public sample plots", counts.approved]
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

    var reset = document.querySelector("[data-reset-demo]");
    reset.addEventListener("click", function () {
      if (!window.confirm("Reset this browser's Traveloa land sample listings and visit requests?")) return;
      saveState(initialState());
      currentFilter = "pending_review";
      render();
    });
    render();
  }

  setupBrowse();
  setupDetail();
  setupSellerForm();
  setupStaff();
})();
