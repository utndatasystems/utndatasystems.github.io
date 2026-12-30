(() => {
  const diagram = document.getElementById("leandb-flow");
  const dialog = document.getElementById("leandb-snippet");
  const title = document.getElementById("leandb-snippet-title");
  const code = document.getElementById("leandb-snippet-code");
  let snippets;
  let activeButton;

  diagram.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-snippet]");
    if (!button) return;

    activeButton = button;
    title.textContent = button.getAttribute("aria-label");
    code.textContent = "Loading snippet…";
    dialog.showModal();

    snippets ??= fetch(diagram.dataset.snippetsUrl)
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load LeanDB snippets");
        return new DOMParser().parseFromString(await response.text(), "text/html");
      })
      .catch(() => {
        snippets = undefined;
        return null;
      });

    const source = await snippets;
    if (!dialog.open || activeButton !== button) return;

    const snippet = source?.getElementById(button.dataset.snippet);
    if (snippet) {
      code.replaceChildren(snippet.content.cloneNode(true));
    } else {
      code.textContent = "Could not load this snippet.";
    }
  });
})();
