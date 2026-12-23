// Shared script: active page in the menu, background music, chatbot.

// 1. Highlight the active page in the navigation menu
(function () {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (link) {
    if (link.getAttribute("href") === page) link.classList.add("active");
  });
})();

// 2. Background music (AI-generated, Suno) with play/pause and volume.
// The music remembers its state, so it continues on the next page.
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const volume = document.getElementById("music-volume");

function saveMusic() {
  try {
    localStorage.setItem("musicOn", music.paused ? "no" : "yes");
    localStorage.setItem("musicTime", music.currentTime);
    localStorage.setItem("musicVolume", volume.value);
  } catch (e) {}
}

function playMusic() {
  return music.play().then(function () { musicBtn.textContent = "❚❚"; saveMusic(); });
}

if (music && musicBtn) {
  let savedOn = "no", savedTime = 0, savedVolume = 40;
  try {
    savedOn = localStorage.getItem("musicOn") || "no";
    savedTime = Number(localStorage.getItem("musicTime")) || 0;
    savedVolume = Number(localStorage.getItem("musicVolume") || 40);
  } catch (e) {}
  volume.value = savedVolume;
  music.volume = savedVolume / 100;
  music.currentTime = savedTime;

  // continue the music from the previous page
  if (savedOn === "yes") {
    playMusic().catch(function () {
      // the browser blocked autoplay: start again on the first tap anywhere
      document.addEventListener("click", function resume(e) {
        if (e.target !== musicBtn) playMusic().catch(function () {});
        document.removeEventListener("click", resume);
      });
    });
  }

  musicBtn.addEventListener("click", function () {
    if (music.paused) {
      playMusic().catch(function () { musicBtn.title = "Music file not found"; });
    } else {
      music.pause();
      musicBtn.textContent = "▶";
      saveMusic();
    }
  });
  volume.addEventListener("input", function () { music.volume = volume.value / 100; saveMusic(); });
  window.addEventListener("pagehide", saveMusic);
  setInterval(function () { if (!music.paused) saveMusic(); }, 1000);
}

// 3. Chatbot window (rule-based, uses the BOOKS dataset)
const chatToggle = document.getElementById("chat-toggle");
const chatWindow = document.getElementById("chat-window");
const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-text");

chatToggle.addEventListener("click", function () {
  chatWindow.classList.toggle("open");
  chatToggle.textContent = chatWindow.classList.contains("open") ? "✕" : "💬";
});

function addChat(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.innerText = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function listTitles(books) {
  return books.map(function (b) { return b.title + " (" + b.author + ")"; }).join(", ");
}

function botReply(question) {
  const q = question.toLowerCase();
  const genres = ["classic", "fantasy", "romance", "mystery", "dystopian", "sci-fi", "philosophy", "non-fiction", "historical"];

  // a book title or author from our dataset
  const found = BOOKS.find(function (b) {
    const surname = b.author.toLowerCase().split(" ").pop();
    return q.includes(b.title.toLowerCase()) || new RegExp("\\b" + surname + "\\b").test(q);
  });
  if (found) return found.title + " by " + found.author + " (" + found.year + ", " + found.genre + ", about " + found.pages + " pages). " + found.about;

  for (const g of genres) {
    if (q.includes(g) || (g === "sci-fi" && q.includes("science"))) {
      const list = BOOKS.filter(function (b) { return b.genre.toLowerCase() === g; });
      return "Our " + list[0].genre + " books: " + listTitles(list) + ".";
    }
  }
  if (/\b(hi|hello|hey)\b|привет|сәлем/.test(q)) return "Hello! I am BookBot. Ask me about books, genres or how to use this website.";
  if (q.includes("recommend") || q.includes("suggest") || q.includes("what should i read") || q.includes("посоветуй")) {
    const b = BOOKS[Math.floor(Math.random() * BOOKS.length)];
    return "Try \"" + b.title + "\" by " + b.author + ": " + b.about + " For a personal pick, open the AI Advisor page.";
  }
  if (q.includes("short")) return "Short books in our list: " + listTitles(BOOKS.filter(function (b) { return b.pages < 250; })) + ".";
  if (q.includes("how many")) return "Our collection has " + BOOKS.length + " books in 9 genres.";
  if (q.includes("genre")) return "We have these genres: Classic, Fantasy, Romance, Mystery, Dystopian, Sci-fi, Philosophy, Non-fiction and Historical.";
  if (q.includes("advisor") || q.includes("agent")) return "The AI Advisor picks books by your mood, genre and reading time. It can also search millions of books through the Open Library API.";
  if (q.includes("table")) return "On the Books page you can sort the table, search, filter by genre, mark favourites and add your own book.";
  if (q.includes("music")) return "Use the ▶ button in the header to play or pause the AI-generated background music and the slider to change the volume.";
  if (q.includes("who made") || q.includes("author of") || q.includes("created")) return "This website was made by Parkhat Amina and Tursyngali Zhanel for the ICT course at Narxoz University.";
  if (q.includes("thank")) return "You're welcome! Happy reading 📚";
  if (/\bbye\b/.test(q)) return "Goodbye! Come back for your next book.";
  return "Sorry, I can only talk about books and this website. Try: \"recommend a book\", \"fantasy\" or \"short books\".";
}

function sendChat(text) {
  const question = (text || chatInput.value).trim();
  if (question === "") return;
  addChat(question, "user");
  addChat(botReply(question), "bot");
  chatInput.value = "";
}

document.getElementById("chat-send").addEventListener("click", function () { sendChat(); });
chatInput.addEventListener("keydown", function (e) { if (e.key === "Enter") sendChat(); });
document.querySelectorAll(".chat-quick button").forEach(function (btn) {
  btn.addEventListener("click", function () { sendChat(btn.textContent); });
});
addChat("Hi! I am BookBot 📚 Ask me about books, genres or this website.", "bot");

// 4. Statistics on the Home page and the genre chart on the Analysis page
const homeStats = document.getElementById("home-stats");
if (homeStats) {
  const genres = new Set(BOOKS.map(function (b) { return b.genre; }));
  const avgPages = Math.round(BOOKS.reduce(function (s, b) { return s + b.pages; }, 0) / BOOKS.length);
  const years = BOOKS.map(function (b) { return b.year; });
  const items = [[BOOKS.length, "books"], [genres.size, "genres"], [avgPages, "pages on average"], [Math.min.apply(null, years) + "–" + Math.max.apply(null, years), "years covered"]];
  items.forEach(function (it) {
    const d = document.createElement("div");
    d.className = "stat";
    d.innerHTML = "<b>" + it[0] + "</b><span>" + it[1] + "</span>";
    homeStats.appendChild(d);
  });
}
const chart = document.getElementById("genre-chart");
if (chart) {
  const counts = {};
  BOOKS.forEach(function (b) { counts[b.genre] = (counts[b.genre] || 0) + 1; });
  const max = Math.max.apply(null, Object.values(counts));
  Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).forEach(function (g) {
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = "<span>" + g + "</span><div><div class='bar'></div></div><b>" + counts[g] + "</b>";
    chart.appendChild(row);
    const bar = row.querySelector(".bar");
    setTimeout(function () { bar.style.width = (counts[g] / max * 100) + "%"; }, 100);
  });
}
