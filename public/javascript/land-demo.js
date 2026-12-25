(function () {
  "use strict";

  var STORAGE_KEY = "traveloa.land.v3";
  var memoryState = null;
  var photos = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85"
  ];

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
    return { listings: seedListings(), visits: [], favorites: [] };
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
        if (parsed && Array.isArray(parsed.listings)) {
          parsed.visits = Array.isArray(parsed.visits) ? parsed.visits : [];
          parsed.favorites = Array.isArray(parsed.favorites) ? parsed.favorites : [];
          memoryState = parsed;
          return parsed;
        }
      }
    } catch (error) {
      // Recover with the listings available on the current page.
    }
    memoryState = initialState();
    saveState(memoryState);
    return memoryState;
  }

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function money(value) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value) || 0);
  }

  function savedIds() {
    return loadState().favorites;
  }

  function setFavorite(id, isSaved) {
    var state = loadState();
    var next = state.favorites.filter(function (favorite) { return favorite !== id; });
    if (isSaved) next.push(id);
    state.favorites = next;
    saveState(state);
  }

  function setHeart(button, isSaved) {
    button.classList.toggle("is-saved", isSaved);
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute("aria-label", isSaved ? "Remove from saved plots" : "Save plot");
    button.innerHTML = '<i class="' + (isSaved ? "fa-solid" : "fa-regular") + ' fa-heart" aria-hidden="true"></i>';
  }

  function createCard(listing) {
    var article = make("article", "listing-box land-plot-card");
    var media = make("div", "thumbnail");
    var imageLink = make("a", "land-image-link");
    imageLink.href = "/land/" + encodeURIComponent(listing.id);
    imageLink.setAttribute("aria-label", listing.title + " plot details");
    var image = make("img", "land-card-image");
    image.src = listing.image || photos[0];
    image.alt = listing.title;
    image.loading = "lazy";
    image.decoding = "async";
    imageLink.appendChild(image);
    media.appendChild(imageLink);

    var heart = make("button", "heart_icon favorite-button");
    heart.type = "button";
    setHeart(heart, savedIds().indexOf(listing.id) !== -1);
    heart.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      setFavorite(listing.id, savedIds().indexOf(listing.id) === -1);
      var parent = document.querySelector("[data-listing-results]");
      if (parent) renderBrowse(parent);
      else setHeart(heart, savedIds().indexOf(listing.id) !== -1);
    });
    media.appendChild(heart);

    var info = make("div", "listing-info");
    var content = make("div", "listing-text");
    content.appendChild(make("div", "listing-name", listing.title));
    content.appendChild(make("div", "channelname", listing.locality + ", " + listing.city));
    content.appendChild(make("div", "listing-view", money(listing.price) + " · " + listing.area + " sq yd"));
    info.appendChild(content);
    article.appendChild(media);
    article.appendChild(info);
    return article;
  }

  var browseForm;
  var browseSearch;
  var savedMode = false;

  function renderBrowse(resultsElement) {
    if (!resultsElement || !browseForm) return;
    var state = loadState();
    var search = String(browseSearch ? browseSearch.value : "").trim().toLowerCase();
    var city = browseForm.elements.city.value;
    var type = browseForm.elements.type.value;
    var maxPrice = browseForm.elements.maxPrice.value;
    var sort = browseForm.elements.sort.value;
    var listings = state.listings.filter(function (listing) {
      return listing.status === "approved";
    });
    if (savedMode) listings = listings.filter(function (listing) { return state.favorites.indexOf(listing.id) !== -1; });
    listings = listings.filter(function (listing) {
      var words = (listing.title + " " + listing.locality + " " + listing.city).toLowerCase();
      return (!search || words.indexOf(search) !== -1) &&
        (city === "all" || listing.city === city) &&
        (type === "all" || listing.type === type) &&
        (maxPrice === "all" || Number(listing.price) <= Number(maxPrice));
    });
    if (sort === "price-asc") listings.sort(function (a, b) { return a.price - b.price; });
    if (sort === "price-desc") listings.sort(function (a, b) { return b.price - a.price; });
    if (sort === "area-desc") listings.sort(function (a, b) { return b.area - a.area; });

    var count = document.querySelector("[data-listing-count]");
    var title = document.querySelector("[data-results-title]");
    var empty = document.querySelector("[data-empty-state]");
    if (count) count.textContent = listings.length + (listings.length === 1 ? " plot" : " plots");
    if (title) title.firstChild.textContent = savedMode ? "Saved plots " : search ? "Search results " : type !== "all" ? type + " plots " : "Trending plots ";
    resultsElement.replaceChildren();
    if (empty) empty.hidden = listings.length > 0;
    if (!listings.length) return;

    var sections = [];
    if (type !== "all" || savedMode || search) {
      sections.push({ name: savedMode ? "Saved plots" : search ? "Matches" : type + " plots", filterValue: savedMode ? "saved" : type, items: listings });
    } else {
      ["Residential", "Commercial", "Agricultural"].forEach(function (kind) {
        var items = listings.filter(function (listing) { return listing.type === kind; });
        if (items.length) sections.push({ name: kind === "Agricultural" ? "Agricultural land" : kind + " plots", filterValue: kind, items: items });
      });
    }
    sections.forEach(function (group) {
      var section = make("section", "land-listing-group");
      var heading = make("div", "land-group-heading");
      var title = make("h3", "", group.name);
      title.appendChild(make("i", "fa-solid fa-angle-right"));
      heading.appendChild(title);
      var link = make("a", "", "See all");
      link.href = group.filterValue === "saved" ? "/land?saved=1" : group.filterValue && group.filterValue !== "all" ? "/land?type=" + encodeURIComponent(group.filterValue) : "/land";
      heading.appendChild(link);
      section.appendChild(heading);
      var row = make("div", "listing-content land-listing-row");
      group.items.forEach(function (listing) { row.appendChild(createCard(listing)); });
      section.appendChild(row);
      resultsElement.appendChild(section);
    });
  }

  function setupBrowse() {
    var results = document.querySelector("[data-listing-results]");
    if (!results) return;
    browseForm = document.querySelector("[data-land-filters]");
    browseSearch = document.querySelector("[data-land-search-input]");
    var params = new URLSearchParams(window.location.search);
    if (browseSearch) browseSearch.value = params.get("q") || "";
    if (params.get("type")) browseForm.elements.type.value = params.get("type");
    savedMode = params.get("saved") === "1";
    var categoryButtons = Array.prototype.slice.call(document.querySelectorAll("[data-land-type-shortcut]"));
    var clear = document.querySelector("[data-clear-filters]");

    function activate(button) {
      categoryButtons.forEach(function (item) {
        var active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
    }
    var initialCategory = categoryButtons.find(function (button) {
      var value = button.getAttribute("data-land-type-shortcut");
      return savedMode ? value === "saved" : value === browseForm.elements.type.value;
    });
    if (initialCategory) activate(initialCategory);

    categoryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var value = button.getAttribute("data-land-type-shortcut");
        savedMode = value === "saved";
        browseForm.elements.type.value = savedMode || value === "all" ? "all" : value;
        activate(button);
        renderBrowse(results);
      });
    });
    browseForm.addEventListener("change", function () {
      savedMode = false;
      var selected = browseForm.elements.type.value;
      categoryButtons.forEach(function (button) {
        var value = button.getAttribute("data-land-type-shortcut");
        var active = value === selected || (selected === "all" && value === "all");
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      renderBrowse(results);
    });
    if (browseSearch) browseSearch.addEventListener("input", function () { renderBrowse(results); });
    clear.addEventListener("click", function () {
      browseForm.reset();
      if (browseSearch) browseSearch.value = "";
      savedMode = false;
      var all = categoryButtons.find(function (button) { return button.getAttribute("data-land-type-shortcut") === "all"; });
      if (all) activate(all);
      renderBrowse(results);
    });
    renderBrowse(results);
  }

  function setupDetail() {
    var page = document.querySelector("[data-detail-id]");
    if (!page) return;
    var listing = loadState().listings.find(function (item) { return item.id === page.getAttribute("data-detail-id"); });
    if (!listing || listing.status !== "approved") {
      page.innerHTML = '<div class="land-empty"><h3>Plot not available</h3><a href="/land">Back to plots</a></div>';
      return;
    }
    var image = document.querySelector("[data-detail-image]");
    image.src = listing.image || photos[0];
    image.alt = listing.title + " in " + listing.locality;
    document.querySelector("[data-detail-title]").textContent = listing.title;
    document.querySelector("[data-detail-type]").textContent = listing.type + " land";
    document.querySelector("[data-detail-area]").textContent = listing.area + " sq yd";
    document.querySelector("[data-detail-price]").textContent = money(listing.price);
    document.querySelector("[data-detail-location]").textContent = listing.locality + ", " + listing.city + ", Rajasthan";
    document.querySelector("[data-detail-description]").textContent = listing.note || "";
    var mapLink = document.querySelector("[data-map-link]");
    mapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(listing.locality + ", " + listing.city + ", Rajasthan");
    var facts = document.querySelector("[data-detail-facts]");
    [
      ["Land area", listing.area + " sq yd"],
      ["Land type", listing.type],
      ["Road access", listing.road || "Details available on request"],
      ["Asking price", money(listing.price)]
    ].forEach(function (entry) {
      var item = make("span", "", "");
      item.appendChild(make("strong", "", entry[0] + ": "));
      item.appendChild(document.createTextNode(entry[1]));
      facts.appendChild(item);
    });
    var heart = document.querySelector("[data-detail-favorite]");
    setHeart(heart, savedIds().indexOf(listing.id) !== -1);
    heart.addEventListener("click", function () {
      setFavorite(listing.id, savedIds().indexOf(listing.id) === -1);
      setHeart(heart, savedIds().indexOf(listing.id) !== -1);
    });
    var share = document.querySelector("[data-share-listing]");
    share.addEventListener("click", async function () {
      var shareData = { title: listing.title, text: listing.locality + ", " + listing.city, url: window.location.href };
      try {
        if (navigator.share) await navigator.share(shareData);
        else {
          await navigator.clipboard.writeText(window.location.href);
          share.textContent = "Link copied";
        }
      } catch (error) {
        share.textContent = "Share link";
      }
    });

    var dateInput = document.querySelector("#visit-date");
    var now = new Date();
    dateInput.min = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    var visitForm = document.querySelector("[data-visit-form]");
    visitForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(visitForm);
      var state = loadState();
      state.visits.push({
        id: "visit-" + Date.now().toString(36),
        listingId: listing.id,
        date: formData.get("date"),
        window: formData.get("window"),
        createdAt: new Date().toISOString()
      });
      saveState(state);
      document.querySelector("[data-visit-feedback]").textContent = "Your preferred visit time has been saved.";
      visitForm.reset();
      dateInput.min = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    });

    var similar = document.querySelector("[data-similar-listings]");
    var related = loadState().listings.filter(function (item) {
      return item.status === "approved" && item.id !== listing.id && item.city === listing.city;
    }).slice(0, 3);
    related.forEach(function (item) {
      var card = make("a", "similar-card");
      card.href = "/land/" + encodeURIComponent(item.id);
      var photo = make("div", "similar-image");
      photo.style.backgroundImage = "url('" + item.image + "')";
      card.appendChild(photo);
      var info = make("div", "similar-info");
      info.appendChild(make("div", "similar-title", item.title));
      info.appendChild(make("div", "similar-location", item.locality + ", " + item.city));
      info.appendChild(make("div", "similar-price", money(item.price)));
      card.appendChild(info);
      similar.appendChild(card);
    });
    if (!related.length) document.querySelector(".land-related-head").hidden = true;
  }

  function setupSeller() {
    var form = document.querySelector("[data-seller-form]");
    if (!form) return;
    var previewTitle = document.querySelector("[data-preview-title]");
    var previewPrice = document.querySelector("[data-preview-price]");
    var previewLocation = document.querySelector("[data-preview-location]");
    var previewDescription = document.querySelector("[data-preview-description]");
    var previewImage = document.querySelector("[data-preview-image]");
    var titleInput = form.elements.title;
    var cityInput = form.elements.city;
    var localityInput = form.elements.locality;
    var priceInput = form.elements.price;
    var noteInput = form.elements.note;
    var imageInput = form.elements.image;

    function updatePreview() {
      previewTitle.textContent = titleInput.value || "Residential plot";
      previewPrice.textContent = priceInput.value ? money(priceInput.value) : "Asking price";
      previewLocation.textContent = "📍 " + (localityInput.value || "Locality") + ", " + (cityInput.value || "Jaipur");
      previewDescription.textContent = noteInput.value || "A clear, useful listing for buyers.";
      if (imageInput.value && /^https?:\/\//i.test(imageInput.value)) previewImage.src = imageInput.value;
    }
    form.addEventListener("input", updatePreview);
    form.addEventListener("change", updatePreview);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var state = loadState();
      state.listings.unshift({
        id: "plot-" + Date.now().toString(36),
        title: String(data.get("title") || "").trim(),
        locality: String(data.get("locality") || "").trim(),
        city: String(data.get("city") || "").trim(),
        type: String(data.get("type") || "").trim(),
        area: Number(data.get("area")),
        price: Number(data.get("price")),
        road: String(data.get("road") || "Not specified"),
        note: String(data.get("note") || "").trim(),
        image: /^https?:\/\//i.test(String(data.get("image") || "")) ? String(data.get("image")) : photos[0],
        status: "pending_review",
        createdAt: new Date().toISOString()
      });
      saveState(state);
      var notice = document.querySelector("[data-submission-success]");
      notice.hidden = false;
      notice.textContent = "Your listing has been added for review.";
      form.reset();
      updatePreview();
      notice.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    updatePreview();
  }

  function setupStaff() {
    var list = document.querySelector("[data-review-list]");
    if (!list) return;
    var active = "pending_review";
    var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-review-filter]"));
    var stats = document.querySelector("[data-review-stats]");
    var empty = document.querySelector("[data-review-empty]");
    var statusLabels = { pending_review: "Pending review", on_hold: "On hold", rejected: "Rejected", approved: "Approved" };

    function setStatus(id, status) {
      var state = loadState();
      var listing = state.listings.find(function (item) { return item.id === id; });
      if (!listing) return;
      listing.status = status;
      listing.reviewUpdatedAt = new Date().toISOString();
      saveState(state);
      render();
    }

    function addField(container, label, value) {
      var cell = make("div", "");
      cell.appendChild(make("span", "", label));
      cell.appendChild(make("b", "", value));
      container.appendChild(cell);
    }

    function renderCard(item) {
      var card = make("article", "review-card");
      var image = make("img", "review-photo");
      image.src = item.image || photos[0];
      image.alt = item.title;
      card.appendChild(image);
      var main = make("div", "review-main");
      var top = make("div", "review-card-top");
      var titleWrap = make("div", "");
      titleWrap.appendChild(make("h2", "review-title", item.title));
      titleWrap.appendChild(make("p", "review-subtitle", item.locality + ", " + item.city + " · " + new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })));
      top.appendChild(titleWrap);
      top.appendChild(make("span", "status-chip " + item.status, statusLabels[item.status] || item.status));
      main.appendChild(top);

      var fields = make("div", "review-fields");
      addField(fields, "Land type", item.type);
      addField(fields, "Area", item.area + " sq yd");
      addField(fields, "Asking price", money(item.price));
      addField(fields, "Road access", item.road || "Not specified");
      main.appendChild(fields);
      if (item.note) main.appendChild(make("p", "review-note", item.note));

      var actions = make("div", "review-actions");
      if (item.status === "pending_review" || item.status === "on_hold") {
        [["Approve listing", "approved", "approve"], [item.status === "on_hold" ? "Return to review" : "Hold for details", item.status === "on_hold" ? "pending_review" : "on_hold", ""], ["Reject listing", "rejected", "reject"]].forEach(function (action) {
          var button = make("button", "review-action " + action[2], action[0]);
          button.type = "button";
          button.addEventListener("click", function () { setStatus(item.id, action[1]); });
          actions.appendChild(button);
        });
      } else if (item.status === "rejected") {
        var reopen = make("button", "review-action", "Return to review");
        reopen.type = "button";
        reopen.addEventListener("click", function () { setStatus(item.id, "pending_review"); });
        actions.appendChild(reopen);
      }
      main.appendChild(actions);
      card.appendChild(main);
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
      stats.replaceChildren();
      [["Pending review", counts.pending_review], ["On hold", counts.on_hold], ["Rejected", counts.rejected], ["Approved listings", counts.approved]].forEach(function (item) {
        var tile = make("div", "stat-card");
        tile.appendChild(make("span", "", item[0]));
        tile.appendChild(make("strong", "", item[1]));
        stats.appendChild(tile);
      });
      tabs.forEach(function (tab) {
        var selected = tab.getAttribute("data-review-filter") === active;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
      });
      var visible = listings.filter(function (item) { return item.status === active; });
      list.replaceChildren();
      visible.forEach(function (item) { list.appendChild(renderCard(item)); });
      empty.hidden = visible.length > 0;
    }
    tabs.forEach(function (tab) {
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(tab.classList.contains("active")));
      tab.addEventListener("click", function () {
        active = tab.getAttribute("data-review-filter");
        render();
      });
    });
    render();
  }

  setupBrowse();
  setupDetail();
  setupSeller();
  setupStaff();
})();
