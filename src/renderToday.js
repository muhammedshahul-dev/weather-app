export function renderCurrent(status) {
  const loc = document.getElementById("city");
  loc.textContent = status.address;

  const fullAddress = document.getElementById("fulladd");
  fullAddress.textContent = status.fullLocation;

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
}

function formatHour(datetime = "") {
  return datetime.slice(0, 5); // "14:00:00" -> "14:00"
}

export function renderHour(hourList) {
  const hours = document.getElementById("hours");
  if (!hours || !Array.isArray(hourList)) return;

  hours.replaceChildren();
  hours.className =
    "flex flex-row flex-nowrap gap-3 overflow-x-auto my-4 pb-2 bg-white text-neutral-900";

  hourList.slice(0, 12).forEach((element) => {
    const div = document.createElement("div");
    div.className =
      "shrink-0 min-w-[4.75rem] rounded-lg border border-neutral-200 px-3 py-3 text-center tabular-nums";

    const time = document.createElement("p");
    time.className = "text-xs text-neutral-500";
    time.textContent = formatHour(element.datetime);

    const icon = document.createElement("p");
    icon.className = "my-1.5 text-sm text-neutral-700";
    icon.textContent = element.conditions;

    const temp = document.createElement("p");
    temp.className = "text-sm font-medium text-neutral-900";
    temp.textContent = `${Math.round(element.temp)}°`;

    div.append(time, icon, temp);
    hours.appendChild(div);
  });
}

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function renderDays(days) {
  const mom = document.getElementById("day");
  if (!mom || !Array.isArray(days)) return;

  const list = days.slice(0, 7);
  const globalMin = Math.min(...list.map((d) => Number(d.tempmin)));
  const globalMax = Math.max(...list.map((d) => Number(d.tempmax)));
  const span = Math.max(globalMax - globalMin, 1);

  mom.replaceChildren();
  mom.className =
    "w-full max-w-3xl divide-y divide-neutral-200 border-y border-neutral-200 bg-white text-neutral-900";

  list.forEach((el, idx) => {
    const row = document.createElement("div");
    row.className =
      "grid grid-cols-[5rem_1fr_auto] items-center gap-4 py-3 text-sm";

    // Day label ("Today" for first item, short weekday otherwise)
    const day = document.createElement("p");
    day.className = "font-medium text-neutral-900";
    if (idx === 0) {
      day.textContent = "Today";
    } else {
      const d = new Date(`${el.datetime}T00:00:00`).getDay();
      day.textContent = dayNames[d];
    }

    // Condition text
    const condition = document.createElement("p");
    condition.className = "text-neutral-500 truncate";
    condition.textContent = el.conditions;

    // Min + range bar + Max
    const rangeWrap = document.createElement("div");
    rangeWrap.className = "flex items-center gap-3 tabular-nums";

    const tempmin = document.createElement("span");
    tempmin.className = "w-8 text-right text-neutral-500";
    tempmin.textContent = `${Math.round(el.tempmin)}°`;

    const track = document.createElement("div");
    track.className =
      "relative h-[2px] w-24 sm:w-28 bg-neutral-200 rounded-full";

    const leftPct = ((Number(el.tempmin) - globalMin) / span) * 100;
    const widthPct = Math.max(
      ((Number(el.tempmax) - Number(el.tempmin)) / span) * 100,
      8,
    );

    const bar = document.createElement("div");
    bar.className = "absolute top-0 h-full rounded-full bg-neutral-800";
    bar.style.left = `${leftPct}%`;
    bar.style.width = `${widthPct}%`;

    track.appendChild(bar);

    const tempmax = document.createElement("span");
    tempmax.className = "w-8 text-right font-medium text-neutral-900";
    tempmax.textContent = `${Math.round(el.tempmax)}°`;

    rangeWrap.append(tempmin, track, tempmax);
    row.append(day, condition, rangeWrap);
    mom.appendChild(row);
  });
}
