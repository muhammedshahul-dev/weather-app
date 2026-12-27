import { weather } from "./weather.js";
import "./toggle-btn.js";

export async function todayStatus(location, unitGroup) {
  const data = await weather(location, unitGroup);
  const today = data.days[0];
  return {
    fullLocation: data.resolvedAddress,
    address: data.address,
    temp: today.temp,
    humidity: today.humidity,
    feelslike: today.feelslike,
    windspeed: today.windspeed,
    icon: today.icon,
    visibility: today.visibility,
  };
}
todayStatus("koduvally", "us");
