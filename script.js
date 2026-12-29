const grid = document.getElementById("lessonGrid");
const searchInput = document.getElementById("searchInput");
const levelFilter = document.getElementById("levelFilter");
const countLabel = document.getElementById("lessonCount");
const emptyState = document.getElementById("emptyState");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function googleLink(text) {
  // 開啟 Google 翻譯頁面；學生可在頁面中按喇叭聽發音。
  return "https://translate.google.com/?sl=en&tl=zh-TW&text=" +
    encodeURIComponent(text) + "&op=translate";
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("目前的瀏覽器不支援語音播放，請改用 Google 發音。");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.88;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function actionButtons(text) {
  const safe = escapeHTML(text);
  const encoded = encodeURIComponent(text);
  return `<div class="actions">
    <button class="action-btn primary" type="button" data-speak="${safe}" aria-label="播放 ${safe}">▶ 播放</button>
    <a class="action-btn" href="${googleLink(text)}" target="_blank" rel="noopener noreferrer">◎ Google</a>
  </div>`;
}

function lessonMatches(lessons, query, level) {
  const levelMatch = level === "all" || lesson.level === level;
  const haystack = [
    lessons.title, lessons.topic,
    ...lesson.vocabulary.flatMap(item => [item.word, item.meaning]),
    ...lesson.sentences.flatMap(item => [item.english, item.chinese])
  ].join(" ").toLocaleLowerCase();
  return levelMatch && haystack.includes(query.toLocaleLowerCase());
}

function render() {
  const query = searchInput.value.trim();
  const level = levelFilter.value;
  const filtered = lessons.filter(lessons => lessonMatches(lesson, query, level));

  countLabel.textContent = `${filtered.length} 個單元`;
  emptyState.hidden = filtered.length !== 0;

  grid.innerHTML = filtered.map(lesson => `
    <article class="lesson-card">
      <div class="card-top">
        <span class="level-tag">${escapeHTML(lesson.level)}</span>
        <span class="lesson-number">${escapeHTML(lesson.id)}</span>
      </div>
      <h3>${escapeHTML(lesson.title)}</h3>
      <p class="topic">${escapeHTML(lesson.topic)}</p>

      <div class="card-divider"></div>
      <p class="content-label">VOCABULARY · 單字</p>
      <div class="word-list">
        ${lesson.vocabulary.map(item => `
          <div class="word-row">
            <div class="word-info">
              <span class="word">${escapeHTML(item.word)}</span>
              <span class="meaning">${escapeHTML(item.meaning)}</span>
            </div>
            ${actionButtons(item.word)}
          </div>`).join("")}
      </div>

      <div class="card-divider"></div>
      <p class="content-label">EXAMPLE SENTENCES · 例句</p>
      <div class="sentence-list">
        ${lesson.sentences.map(item => `
          <div class="sentence-item">
            <p class="sentence-en">${escapeHTML(item.english)}</p>
            <p class="sentence-zh">${escapeHTML(item.chinese)}</p>
            ${actionButtons(item.english)}
          </div>`).join("")}
      </div>
    </article>
  `).join("");
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-speak]");
  if (button) speak(button.dataset.speak);
});
searchInput.addEventListener("input", render);
levelFilter.addEventListener("change", render);
render();
