import { weather } from "./weather.js";
import "./toggle-btn.js";

export async function todayStatus(
  location = "kozhikode ",
  unitGroup = "metric",
) {
  const data = await weather(location, unitGroup);
  const today = data?.days?.[0];
  location ?? "kerela";
  unitGroup ?? "metric";
  if (!today) {
    throw new Error("cant find this city");
  }
  console.log(today);
  return {
    conditions: data.conditions,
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
