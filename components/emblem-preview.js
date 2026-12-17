// Design-stand comparison. Query parameter makes variants shareable.
const shell = document.querySelector(".app-shell");
const select = document.querySelector("#emblemPreview");
const modes = new Set(["off", "relief", "engraved"]);

function applyPreview(mode) {
  const valid = modes.has(mode) ? mode : "off";
  shell.dataset.emblemPreview = valid;
  select.value = valid;
  return valid;
}

if (shell && select) {
  applyPreview(new URL(location.href).searchParams.get("emblem"));
  select.addEventListener("change", () => {
    const mode = applyPreview(select.value);
    const url = new URL(location.href);
    url.searchParams.set("emblem", mode);
    history.replaceState(history.state, "", url);
  });
}
