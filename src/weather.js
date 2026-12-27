export async function weather(location = "kozhikode", unitGroup = "metric") {
  const api = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}`;
  try {
    const response = await fetch(api);
    if (!response.ok) {
      throw new Error(`http error status ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("you have some errors", error);
  }
}
