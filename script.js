const chapters = Array.from(document.querySelectorAll(".chapter"));
const toggleChapters = document.querySelector("#toggle-chapters");

function updateToggleLabel() {
  toggleChapters.textContent = chapters.every(chapter => chapter.open)
    ? "Свернуть все"
    : "Раскрыть все";
}

function openLinkedChapter(hash) {
  const chapter = chapters.find(item => "#" + item.id === hash);
  if (chapter) chapter.open = true;
}

toggleChapters.hidden = false;
toggleChapters.addEventListener("click", () => {
  const shouldOpen = chapters.some(chapter => !chapter.open);
  chapters.forEach(chapter => { chapter.open = shouldOpen; });
  updateToggleLabel();
});

chapters.forEach(chapter => chapter.addEventListener("toggle", updateToggleLabel));
window.addEventListener("hashchange", () => openLinkedChapter(window.location.hash));

// A repeated click on the current fragment does not fire hashchange.
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || event.button !== 0) return;
  openLinkedChapter(link.hash);
});

openLinkedChapter(window.location.hash);
