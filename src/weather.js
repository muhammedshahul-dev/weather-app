export async function weather(location = "kozhikode", unitGroup = "metric") {
  const encodedLocation = encodeURIComponent(location.trim());
  const api = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodedLocation}?unitGroup=${encodeURIComponent(unitGroup)}`;
  try {
    const response = await fetch(api);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Unable to retrieve weather data", error);
    throw error;
  }
}
