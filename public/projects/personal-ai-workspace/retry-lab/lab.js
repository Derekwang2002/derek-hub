const scenarios = document.querySelector("fieldset");
const advance = document.querySelector("#advance");
const panels = document.querySelectorAll("section > div");
const counts = document.querySelectorAll("li b");
let step = 0;

function render() {
  const scenario = scenarios.querySelector(":checked").value;
  scenarios.disabled = step > 0;
  const trace = scenario === "click" ? [2, 1, 1] : [1, 2, 2];
  counts.forEach((count, i) => { count.textContent = step < 2 ? "–" : trace[i]; });
  panels.forEach((panel, i) => {
    panel.hidden = i !== step;
    advance.children[i].hidden = i !== step;
  });
  document.querySelectorAll("[data-case]").forEach(note => {
    note.hidden = note.dataset.case !== scenario;
  });
}

function start(input) {
  input.checked = true;
  step = 0;
  render();
}

scenarios.addEventListener("change", render);
document.querySelector("#reset").addEventListener("click", () => start(scenarios.querySelector("input")));
advance.addEventListener("click", () => {
  if (step === panels.length - 1) {
    start(scenarios.querySelector("input:not(:checked)"));
    return;
  }
  step++;
  render();
});
render();
