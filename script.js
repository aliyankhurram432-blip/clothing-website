const countdown = document.querySelector("#countdown");
const bundleButtons = document.querySelectorAll("[data-bundle-button]");
const toast = document.querySelector("#toast");
const fitForm = document.querySelector("#fit-form");
const fitResult = document.querySelector("#fit-result");

let remainingSeconds = 4 * 60 * 60;

function renderCountdown() {
  const hours = String(Math.floor(remainingSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(remainingSeconds % 60).padStart(2, "0");
  countdown.textContent = `${hours}:${minutes}:${seconds}`;
  remainingSeconds = Math.max(remainingSeconds - 1, 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

function recommendSize(height, weight) {
  if (height === "tall" && weight === "heavy") {
    return "Recommended: XL · relaxed or oversized fit";
  }

  if (height === "short" && weight === "light") {
    return "Recommended: Small · regular fit";
  }

  if (weight === "heavy" || height === "tall") {
    return "Recommended: Large · regular fit";
  }

  if (weight === "light") {
    return "Recommended: Medium · slim or regular fit";
  }

  return "Recommended: Medium · regular fit";
}

bundleButtons.forEach((button) => {
  button.addEventListener("click", () => showToast("Full look added to cart in one click."));
});

fitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(fitForm);
  fitResult.textContent = recommendSize(formData.get("height"), formData.get("weight"));
});

renderCountdown();
window.setInterval(renderCountdown, 1000);
