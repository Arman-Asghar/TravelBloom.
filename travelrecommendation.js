// --- grab elements (same as yours) ---
const searchbtn = document.getElementById("searchbtn");
const clearbtn = document.getElementById("clearbtn");
const result = document.getElementById("resultContainer");
const mydiv = document.getElementById("dropdown");
const close = document.getElementById("close-btn");
const query = document.getElementById("searchinput");

// show result (always show; no toggle)
const showResult = (name, img, info) => {
  mydiv.style.display = "block";
  result.innerHTML = `
    <h2 class="title">${name}</h2>
    <img class="search-img" src="${img}" alt="${name}">
    <p class="description">${info}</p>
  `;
};

// close dropdown
const closeDropdown = () => {
  mydiv.style.display = "none";
  query.value = "";
};
close.addEventListener("click", closeDropdown);

// clear button
const clearsearch = () => {
  query.value = "";
  mydiv.style.display = "none";
  console.log("Clearing");
};
clearbtn.addEventListener("click", clearsearch);

// fetch with error handling
fetch("travelrecommendation.json")
  .then((res) => {
    if (!res.ok) throw new Error("Could not load catalog");
    return res.json();
  })
  .then((data) => {
    const search = () => {
      const searchQuery = query.value.trim().toLowerCase();
      if (!searchQuery) {
        // optional: show message or simply hide
        mydiv.style.display = "block";
        result.innerHTML = `<p class="notfound">Please enter a search term.</p>`;
        return;
      }

      let notfound = true;
      // use forEach instead of map
      data.countries.forEach((country) => {
        country.cities.forEach((city) => {
          if (city.name.toLowerCase().includes(searchQuery)) {
            showResult(city.name, city.imageUrl, city.description);
            notfound = false;
          }
        });
      });

      data.temples.forEach((temple) => {
        if (temple.name.toLowerCase().includes(searchQuery)) {
          showResult(temple.name, temple.imageUrl, temple.description);
          notfound = false;
        }
      });

      data.beaches.forEach((beach) => {
        if (beach.name.toLowerCase().includes(searchQuery)) {
          showResult(beach.name, beach.imageUrl, beach.description);
          notfound = false;
        }
      });

      if (notfound) {
        mydiv.style.display = "block";
        result.innerHTML = `<p class="notfound">Sorry, we can't find your search.</p>`;
      }
    };

    // click and Enter support
    searchbtn.addEventListener("click", search);
    query.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault(); // prevent form submit if any
        search();
      }
    });
  })
  .catch((err) => {
    console.error(err);
    mydiv.style.display = "block";
    result.innerHTML = `<p class="notfound">Catalog failed to load. Try again later.</p>`;
  });
