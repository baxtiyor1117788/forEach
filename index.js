const countries = [
  {
    name: "Japan",
    region: "Asia",
    image: "https://flagcdn.com/w320/jp.png"
  },
  {
    name: "Uzbekistan",
    region: "Asia",
    image: "https://flagcdn.com/w320/uz.png"
  },
  {
    name: "South Korea",
    region: "Asia",
    image: "https://flagcdn.com/w320/kr.png"
  },
  {
    name: "China",
    region: "Asia",
    image: "https://flagcdn.com/w320/cn.png"
  },

  {
    name: "France",
    region: "Europe",
    image: "https://flagcdn.com/w320/fr.png"
  },
  {
    name: "Germany",
    region: "Europe",
    image: "https://flagcdn.com/w320/de.png"
  },
  {
    name: "Italy",
    region: "Europe",
    image: "https://flagcdn.com/w320/it.png"
  },
  {
    name: "United Kingdom",
    region: "Europe",
    image: "https://flagcdn.com/w320/gb.png"
  },

  {
    name: "USA",
    region: "North America",
    image: "https://flagcdn.com/w320/us.png"
  },
  {
    name: "Canada",
    region: "North America",
    image: "https://flagcdn.com/w320/ca.png"
  },
  {
    name: "Mexico",
    region: "North America",
    image: "https://flagcdn.com/w320/mx.png"
  },

  {
    name: "Brazil",
    region: "South America",
    image: "https://flagcdn.com/w320/br.png"
  },
  {
    name: "Argentina",
    region: "South America",
    image: "https://flagcdn.com/w320/ar.png"
  },

  {
    name: "Egypt",
    region: "Africa",
    image: "https://flagcdn.com/w320/eg.png"
  },
  {
    name: "Nigeria",
    region: "Africa",
    image: "https://flagcdn.com/w320/ng.png"
  },

  {
    name: "Australia",
    region: "Oceania",
    image: "https://flagcdn.com/w320/au.png"
  }
];

const cards = document.getElementById("cards");
const search = document.getElementById("search");
const countryFilter = document.getElementById("countryFilter");
const sort = document.getElementById("sort");
const themeBtn = document.getElementById("themeBtn");

function showCountries() {

  let result = [...countries];

  result = result.filter(item =>
    item.name.toLowerCase().includes(search.value.toLowerCase())
  );

  if(countryFilter.value !== "all") {
    result = result.filter(item =>
      item.region === countryFilter.value
    );
  }

  if(sort.value === "az") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    result.sort((a, b) => b.name.localeCompare(a.name));
  }

  cards.innerHTML = "";

  result.forEach(item => {

    cards.innerHTML += `
      <div class="card">
        <img src="${item.image}" alt="${item.name}">

        <div class="card-content">
          <h2>${item.name}</h2>
          <p>${item.region}</p>
        </div>
      </div>
    `;

  });

}

showCountries();

search.addEventListener("input", showCountries);
countryFilter.addEventListener("change", showCountries);
sort.addEventListener("change", showCountries);

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }

});