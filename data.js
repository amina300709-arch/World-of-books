// Book dataset used by the table, the AI Advisor and the chatbot.
// Page counts are approximate and depend on the edition.
const BOOKS = [
  { title: "1984", author: "George Orwell", year: 1949, genre: "Dystopian", pages: 328, moods: ["thoughtful", "dark"], about: "A man tries to keep his own thoughts in a state that watches everyone." },
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, genre: "Classic", pages: 281, moods: ["thoughtful", "emotional"], about: "A girl in the American South watches her father defend an innocent man." },
  { title: "Pride and Prejudice", author: "Jane Austen", year: 1813, genre: "Romance", pages: 432, moods: ["romantic", "cozy"], about: "Elizabeth Bennet and Mr Darcy learn to look past first impressions." },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, genre: "Classic", pages: 180, moods: ["emotional", "thoughtful"], about: "A mysterious millionaire throws parties to win back his lost love." },
  { title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", year: 1997, genre: "Fantasy", pages: 223, moods: ["adventurous", "cozy"], about: "A boy finds out he is a wizard and goes to Hogwarts." },
  { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, genre: "Fantasy", pages: 310, moods: ["adventurous", "cozy"], about: "Bilbo Baggins leaves home for a journey with dwarves and a dragon." },
  { title: "The Little Prince", author: "Antoine de Saint-Exupery", year: 1943, genre: "Philosophy", pages: 96, moods: ["thoughtful", "emotional", "cozy"], about: "A pilot meets a little prince from another planet." },
  { title: "The Alchemist", author: "Paulo Coelho", year: 1988, genre: "Philosophy", pages: 197, moods: ["motivated", "thoughtful"], about: "A shepherd travels to Egypt to follow his dream." },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", year: 1866, genre: "Classic", pages: 545, moods: ["dark", "thoughtful"], about: "A student commits a crime and struggles with his conscience." },
  { title: "Murder on the Orient Express", author: "Agatha Christie", year: 1934, genre: "Mystery", pages: 256, moods: ["thrilling", "cozy"], about: "Detective Hercule Poirot solves a murder on a snowbound train." },
  { title: "The Hunger Games", author: "Suzanne Collins", year: 2008, genre: "Dystopian", pages: 374, moods: ["thrilling", "adventurous"], about: "Katniss takes her sister's place in a deadly televised game." },
  { title: "Dune", author: "Frank Herbert", year: 1965, genre: "Sci-fi", pages: 412, moods: ["adventurous", "thoughtful"], about: "A young noble fights for survival on a desert planet." },
  { title: "Sapiens", author: "Yuval Noah Harari", year: 2011, genre: "Non-fiction", pages: 443, moods: ["thoughtful"], about: "A short history of humankind from the Stone Age to today." },
  { title: "Atomic Habits", author: "James Clear", year: 2018, genre: "Non-fiction", pages: 320, moods: ["motivated"], about: "How small daily habits lead to big results." },
  { title: "The Da Vinci Code", author: "Dan Brown", year: 2003, genre: "Mystery", pages: 489, moods: ["thrilling"], about: "A professor follows hidden codes in famous works of art." },
  { title: "Jane Eyre", author: "Charlotte Bronte", year: 1847, genre: "Classic", pages: 507, moods: ["romantic", "emotional"], about: "An orphan becomes a governess and finds love and independence." },
  { title: "The Martian", author: "Andy Weir", year: 2011, genre: "Sci-fi", pages: 369, moods: ["adventurous", "motivated"], about: "An astronaut stranded on Mars uses science to survive." },
  { title: "The Book of Words", author: "Abai Kunanbayev", year: 1898, genre: "Philosophy", pages: 140, moods: ["thoughtful", "motivated"], about: "Kazakh poet Abai's 45 short essays about life, work and wisdom (written 1890–1898)." },
  { title: "The Book Thief", author: "Markus Zusak", year: 2005, genre: "Historical", pages: 552, moods: ["emotional", "thoughtful"], about: "A girl in Nazi Germany steals books and shares them with others." },
  { title: "Norwegian Wood", author: "Haruki Murakami", year: 1987, genre: "Romance", pages: 296, moods: ["emotional", "romantic"], about: "A student in Tokyo remembers his first loves." }
];
