/*
 * Cascading dropdown demo.
 * Dataset is a small illustrative sample; extend LOCATIONS to add regions.
 */
const LOCATIONS = {
  India: {
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
    "Delhi": ["New Delhi", "Dwarka", "Rohini"]
  },
  USA: {
    California: ["Los Angeles", "San Francisco", "San Diego"],
    "New York": ["New York City", "Buffalo", "Albany"],
    Texas: ["Houston", "Austin", "Dallas"]
  },
  Canada: {
    Ontario: ["Toronto", "Ottawa", "Hamilton"],
    Quebec: ["Montreal", "Quebec City", "Laval"],
    Alberta: ["Calgary", "Edmonton", "Red Deer"]
  },
  Australia: {
    "New South Wales": ["Sydney", "Newcastle", "Wollongong"],
    Victoria: ["Melbourne", "Geelong", "Ballarat"],
    Queensland: ["Brisbane", "Gold Coast", "Cairns"]
  }
};

function populate(select, values, placeholder) {
  select.replaceChildren(new Option(placeholder, ""));
  values.forEach(value => select.add(new Option(value, value)));
}

function setupCascading(prefix) {
  const country = document.getElementById(`${prefix}-country`);
  const state = document.getElementById(`${prefix}-state`);
  const city = document.getElementById(`${prefix}-city`);
  const output = document.getElementById(`${prefix}-output`);
  const stateWrap = document.getElementById("premium-state-wrap");
  const cityWrap = document.getElementById("premium-city-wrap");

  populate(country, Object.keys(LOCATIONS), "Select Country");
  populate(state, [], "Select State");
  populate(city, [], "Select City");

  function updateDisabled() {
    state.disabled = !country.value;
    city.disabled = !state.value;
    if (prefix === "premium") {
      stateWrap.classList.toggle("is-disabled", state.disabled);
      cityWrap.classList.toggle("is-disabled", city.disabled);
    }
  }

  function updateOutput() {
    const parts = [country.value, state.value, city.value].filter(Boolean);
    output.textContent = parts.length ? parts.join("  /  ") : "";
  }

  country.addEventListener("change", () => {
    populate(state, country.value ? Object.keys(LOCATIONS[country.value]) : [], "Select State");
    populate(city, [], "Select City");
    updateDisabled();
    updateOutput();
  });

  state.addEventListener("change", () => {
    const cities = country.value && state.value ? LOCATIONS[country.value][state.value] : [];
    populate(city, cities || [], "Select City");
    updateDisabled();
    updateOutput();
  });

  city.addEventListener("change", updateOutput);
  updateDisabled();
}

setupCascading("basic");
setupCascading("premium");
