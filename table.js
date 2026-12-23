// Dynamic table: sorting, search, genre filter, favourites and adding a book.
let rows = BOOKS.slice();
let sortKey = "title";
let sortAsc = true;
let favourites = [];
try { favourites = JSON.parse(localStorage.getItem("favBooks")) || []; } catch (e) { favourites = []; }

const tbody = document.getElementById("book-rows");
const search = document.getElementById("search");
const genreFilter = document.getElementById("genre-filter");
const counter = document.getElementById("counter");

function renderTable() {
  const text = search.value.toLowerCase();
  const genre = genreFilter.value;
  let list = rows.filter(function (b) {
    const matchText = b.title.toLowerCase().includes(text) || b.author.toLowerCase().includes(text);
    const matchGenre = genre === "all" || b.genre === genre;
    return matchText && matchGenre;
  });
  list.sort(function (a, b) {
    let x = a[sortKey], y = b[sortKey];
    if (typeof x === "string") { x = x.toLowerCase(); y = y.toLowerCase(); }
    if (x < y) return sortAsc ? -1 : 1;
    if (x > y) return sortAsc ? 1 : -1;
    return 0;
  });
  tbody.innerHTML = "";
  list.forEach(function (b) {
    const isFav = favourites.includes(b.title);
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td><button class='fav' title='Favourite'>" + (isFav ? "★" : "☆") + "</button></td>" +
      "<td><b></b></td><td></td><td>" + b.year + "</td><td><span class='pill'></span></td><td>" + b.pages + "</td>";
    tr.children[1].firstChild.textContent = b.title;
    tr.children[2].textContent = b.author;
    tr.children[4].firstChild.textContent = b.genre;
    tr.querySelector(".fav").addEventListener("click", function () { toggleFav(b.title); });
    tbody.appendChild(tr);
  });
  counter.textContent = "Showing " + list.length + " of " + rows.length + " books · Favourites: " + favourites.length;
  document.querySelectorAll("th[data-key]").forEach(function (th) {
    th.textContent = th.dataset.label + (th.dataset.key === sortKey ? (sortAsc ? " ▲" : " ▼") : "");
  });
}

function toggleFav(title) {
  if (favourites.includes(title)) favourites = favourites.filter(function (t) { return t !== title; });
  else favourites.push(title);
  try { localStorage.setItem("favBooks", JSON.stringify(favourites)); } catch (e) {}
  renderTable();
}

document.querySelectorAll("th[data-key]").forEach(function (th) {
  th.addEventListener("click", function () {
    if (sortKey === th.dataset.key) sortAsc = !sortAsc;
    else { sortKey = th.dataset.key; sortAsc = true; }
    renderTable();
  });
});
search.addEventListener("input", renderTable);
genreFilter.addEventListener("change", renderTable);

document.getElementById("add-form").addEventListener("submit", function (e) {
  e.preventDefault();
  rows.push({
    title: document.getElementById("new-title").value,
    author: document.getElementById("new-author").value,
    year: Number(document.getElementById("new-year").value),
    genre: document.getElementById("new-genre").value,
    pages: Number(document.getElementById("new-pages").value),
    moods: [], about: "Added by a visitor."
  });
  this.reset();
  renderTable();
});

renderTable();
