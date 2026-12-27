export function selectToggleBtn(active, inactive) {
  active.style.backgroundColor = "black";
  active.style.color = "white";

  inactive.style.backgroundColor = "white";
  inactive.style.color = "black";
  return active.id === "f-btn" ? "imperial" : "metric";
}

const fBtn = document.getElementById("f-btn");
const cBtn = document.getElementById("c-btn");

fBtn.addEventListener("click", () => selectToggleBtn(fBtn, cBtn));
cBtn.addEventListener("click", () => selectToggleBtn(cBtn, fBtn));
