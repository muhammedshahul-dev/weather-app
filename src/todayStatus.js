import { weather } from "./weather.js";
import "./toggle-btn.js";

export async function todayStatus(
  location = "kozhikode",
  unitGroup = "metric",
) {
  const data = await weather(location, unitGroup);
  const today = data?.days?.[0];
  if (!today) {
    throw new Error("Can't find weather data for this city");
  }
  return {
    unitGroup,
    conditions: today.conditions,
    fullLocation: data.resolvedAddress,
    address: data.address,
    temp: today.temp,
    humidity: today.humidity,
    feelslike: today.feelslike,
    windspeed: today.windspeed,
    icon: today.icon,
    visibility: today.visibility,
    hours: today.hours,
    days: data.days,
  };
}
