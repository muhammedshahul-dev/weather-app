export function selectToggleBtn(active, inactive) {
  active.style.backgroundColor = "black";
  active.style.color = "white";

  inactive.style.backgroundColor = "white";
  inactive.style.color = "black";
  return active.id === "f-btn" ? "imperial" : "metric";
}
