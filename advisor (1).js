// AI Advisor: recommends books from our dataset and searches the Open Library API.

const MOOD_WORDS = {
  cozy: ["cozy", "calm", "relax", "warm", "уют"],
  adventurous: ["adventure", "journey", "magic", "travel", "приключ"],
  thoughtful: ["think", "deep", "meaning", "philosoph", "smart", "смысл"],
  romantic: ["love", "romance", "romantic", "любов"],
  thrilling: ["thrill", "crime", "detective", "mystery", "exciting", "детектив"],
  motivated: ["motivat", "habit", "success", "inspire", "мотивац"],
  emotional: ["sad", "cry", "emotional", "touching", "грус"],
  dark: ["dark", "scary", "serious"]
};

function lengthOf(pages) {
  if (pages < 250) return "short";
  if (pages <= 400) return "medium";
  return "long";
}

function recommend() {
  const mood = document.getElementById("mood").value;
  const genre = document.getElementById("genre").value;
  const length = document.getElementById("length").value;
  const wish = document.getElementById("wish").value.toLowerCase();

  // moods found in the free-text wish
  const wishMoods = Object.keys(MOOD_WORDS).filter(function (m) {
    return MOOD_WORDS[m].some(function (w) { return wish.includes(w); });
  });

  const scored = BOOKS.map(function (b) {
    let score = 0;
    const why = [];
    if (genre !== "any" && b.genre === genre) { score += 3; why.push("genre: " + b.genre); }
    if (mood !== "any" && b.moods.includes(mood)) { score += 2; why.push("mood: " + mood); }
    wishMoods.forEach(function (m) { if (b.moods.includes(m)) { score += 2; why.push("you asked for something " + m); } });
    if (length !== "any" && lengthOf(b.pages) === length) { score += 2; why.push(length + " book (" + b.pages + " pages)"); }
    if (wish && (wish.includes(b.author.toLowerCase().split(" ").pop()) || wish.includes(b.genre.toLowerCase()))) { score += 3; why.push("matches your words"); }
    return { book: b, score: score, why: why };
  });

  scored.sort(function (a, b) { return b.score - a.score; });
  const top = scored.filter(function (s) { return s.score > 0; }).slice(0, 3);
  const box = document.getElementById("advice");
  box.innerHTML = "";

  if (top.length === 0) {
    box.innerHTML = "<p>I could not find a match. Try another mood or genre, or leave some fields as “Any”.</p>";
    return;
  }
  const intro = document.createElement("p");
  intro.textContent = "I checked all " + BOOKS.length + " books in our data. Here are my top picks:";
  box.appendChild(intro);
  top.forEach(function (s, i) {
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = "<h3></h3><div class='meta'></div><p></p><div class='why'></div>";
    card.querySelector("h3").textContent = (i + 1) + ". " + s.book.title;
    card.querySelector(".meta").textContent = s.book.author + " · " + s.book.year + " · " + s.book.genre;
    card.querySelector("p").textContent = s.book.about;
    card.querySelector(".why").textContent = "Why: " + s.why.join(", ") + ".";
    box.appendChild(card);
  });
}

document.getElementById("advisor-form").addEventListener("submit", function (e) {
  e.preventDefault();
  recommend();
});

// Open Library API search (free, no key needed)
async function searchApi() {
  const query = document.getElementById("api-query").value.trim();
  const out = document.getElementById("api-results");
  const status = document.getElementById("api-status");
  if (query === "") return;
  status.textContent = "Searching Open Library...";
  out.innerHTML = "";
  try {
    const url = "https://openlibrary.org/search.json?q=" + encodeURIComponent(query) + "&limit=8&fields=title,author_name,first_publish_year,cover_i";
    const response = await fetch(url);
    const data = await response.json();
    if (!data.docs || data.docs.length === 0) { status.textContent = "No books found. Try another search."; return; }
    status.textContent = "Found " + data.numFound + " results. Showing the first " + data.docs.length + ":";
    data.docs.forEach(function (d) {
      const div = document.createElement("div");
      div.className = "api-book";
      // Book cover: first from Open Library; if it is missing or does not load,
      // ask the Google Books API for a cover; if there is none, show a book icon.
      const img = document.createElement("img");
      img.alt = d.title;
      const author = d.author_name ? d.author_name[0] : "";
      const showIcon = function () {
        const ph = document.createElement("div");
        ph.textContent = "📖";
        ph.style.cssText = "height:190px;border-radius:8px;margin-bottom:8px;background:#f3e3e1;display:flex;align-items:center;justify-content:center;font-size:56px;";
        img.replaceWith(ph);
      };
      const tryGoogle = function () {
        img.onerror = showIcon;
        const g = "https://www.googleapis.com/books/v1/volumes?maxResults=1&q=" + encodeURIComponent("intitle:" + d.title + (author ? " inauthor:" + author : ""));
        fetch(g).then(function (r) { return r.json(); }).then(function (res) {
          const links = res.items && res.items[0].volumeInfo.imageLinks;
          if (links && links.thumbnail) img.src = links.thumbnail.replace("http://", "https://");
          else showIcon();
        }).catch(showIcon);
      };
      if (d.cover_i) {
        img.onerror = tryGoogle;
        img.src = "https://covers.openlibrary.org/b/id/" + d.cover_i + "-M.jpg";
      } else {
        tryGoogle();
      }
      const t = document.createElement("b");
      t.textContent = d.title;
      const a = document.createElement("div");
      a.textContent = (d.author_name ? d.author_name[0] : "Unknown author") + (d.first_publish_year ? ", " + d.first_publish_year : "");
      div.append(img, t, a);
      out.appendChild(div);
    });
  } catch (err) {
    status.textContent = "Could not connect to Open Library. Check the internet connection and try again.";
  }
}

document.getElementById("api-form").addEventListener("submit", function (e) {
  e.preventDefault();
  searchApi();
});
