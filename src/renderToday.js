import "./todayStatus.js";
import { todayStatus } from "./todayStatus.js";

const status = await todayStatus("kerala", "uk");

const loc = document.getElementById("city");
loc.textContent = status.address;

const fullAddress = document.getElementById("fulladd");
fullAddress.textContent = status.fullLocation;

const conditions = document.getElementById("conditions");
conditions.textContent = status.conditions;

const temp = document.getElementById("temp");
temp.textContent = status.temp;

const feel = document.getElementById("feel");
feel.textContent = status.feelslike;

const humidity = document.getElementById("humidity");
humidity.textContent = status.humidity;

const wind = document.getElementById("wind");
wind.textContent = status.windspeed + " km/h";

const visibility = document.getElementById("visibility");
visibility.textContent = status.visibility;
