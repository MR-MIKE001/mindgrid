const citySelect = document.querySelector("#city");
const messageEl = document.querySelector("#message");
const retryBtn = document.querySelector("#retry");
const saveBtn = document.querySelector("#save-city");
const listEl = document.querySelector("#saved-list");


function showWeather(data) {
  document.querySelector("#temp").textContent = data.current.temperature_2m;
  document.querySelector("#wind").textContent = data.current.wind_speed_10m;
  document.querySelector("#time").textContent = data.current.time;
}

async function getWeather() {
  const parts = citySelect.value.split(",");
  const url = "https://api.open-meteo.com/v1/forecast" +
    `?latitude=${parts[0]}&longitude=${parts[1]}` +
    "&current=temperature_2m,wind_speed_10m";

  messageEl.textContent = "Loading…";   
  retryBtn.hidden = true;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Bad response: " + response.status);
    const data = await response.json();
    messageEl.textContent = "";          
    showWeather(data);
  } catch (error) {
    console.log(error);                 
    messageEl.textContent = "Couldn’t load the weather. Check your connection."; 
    retryBtn.hidden = false;
  }
}

citySelect.addEventListener("change", getWeather);
retryBtn.addEventListener("click", getWeather);


function loadCities() {
  const saved = localStorage.getItem("savedCities");
  return saved === null ? [] : JSON.parse(saved);
}

const savedCities = loadCities();

function renderCities() {
  listEl.textContent = "";
  if (savedCities.length === 0) {
    listEl.textContent = "No saved cities yet.";   
    return;
  }
  for (const city of savedCities) {
    const li = document.createElement("li");
    li.textContent = city;
    listEl.append(li);
  }
}

saveBtn.addEventListener("click", () => {
  const name = citySelect.options[citySelect.selectedIndex].text;
  if (!savedCities.includes(name)) {
    savedCities.push(name);
    localStorage.setItem("savedCities", JSON.stringify(savedCities));
  }
  renderCities();
});

renderCities();
getWeather();

//https://github.com/MR-MIKE001/Mind-Grid-Stall/settings/pages