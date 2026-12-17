// Independent, opt-in design comparison. No persistence outside the URL.
const shell = document.querySelector(".app-shell");
const select = document.querySelector("#battleWear");
const modes = new Set(["off","light","medium","strong"]);
function apply(mode) {
  const valid = modes.has(mode) ? mode : "off";
  shell.dataset.battleWear = valid;
  select.value = valid;
  return valid;
}
if (shell && select) {
  apply(new URL(location.href).searchParams.get("wear"));
  select.addEventListener("change", () => {
    const url = new URL(location.href);
    url.searchParams.set("wear", apply(select.value));
    history.replaceState(history.state, "", url);
  });
}
