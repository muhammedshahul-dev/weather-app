import "./styles.css";
import { todayStatus } from "./todayStatus.js";
import { renderCurrent, renderHour, renderDays } from "./renderToday.js";
import { selectToggleBtn } from "./toggle-btn.js";

const locationInput = document.getElementById("location");
const searchBtn = document.getElementById("fetch");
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
    renderHour(status.hours);
    renderDays(status.days);
  } catch (err) {
    console.error(err.message);
    alert(err.message); // or display it in a <p id="error"> element
  }
}

// Initial load
loadWeather("koduvally", "metric");

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  loadWeather(locationInput.value, currentUnit);
});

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
