import "./styles.css";
import { todayStatus } from "./todayStatus.js";
import { renderCurrent, renderHour, renderDays } from "./renderToday.js";
import { selectToggleBtn } from "./toggle-btn.js";

const locationInput = document.getElementById("location");
const fBtn = document.getElementById("f-btn");
const cBtn = document.getElementById("c-btn");

let currentCity = "koduvally";
let currentUnit = "metric";

async function loadWeather(city = currentCity, unit = currentUnit) {
  const query = city.trim();
  if (!query) return;

  try {
    const status = await todayStatus(query, unit);
    currentCity = query;
    currentUnit = unit;

    renderCurrent(status);
    renderHour(status.hours, unit);
    renderDays(status.days, unit);
  } catch (err) {
    console.error(err.message);
    alert(err.message); // or display it in a <p id="error"> element
  }
}

// Initial load
loadWeather("koduvally", "metric");

const searchBtn = document.getElementById("fetch");
if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    loadWeather(locationInput.value);
  });
}

if (locationInput) {
  locationInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      loadWeather(locationInput.value);
    }
  });
}

fBtn.addEventListener("click", (e) => {
  e.preventDefault();
  selectToggleBtn(fBtn, cBtn);
  loadWeather(currentCity, "us"); // Fahrenheit
});

cBtn.addEventListener("click", (e) => {
  e.preventDefault();
  selectToggleBtn(cBtn, fBtn);
  loadWeather(currentCity, "metric"); // Celsius
});
