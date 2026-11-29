# 🎬 MovieRec

MovieRec is a movie discovery web application built using Vue.js and the TMDB API.  
The goal of this project was to create a clean and modern movie website where users can browse films, search for movies, explore genres, read details about actors, and discover new movies in a visually appealing way.

This project started as a group assignment and was later redesigned, cleaned up, and polished into a portfolio-quality application with a much stronger UI, cleaner code structure, and improved user experience.

---

# ✨ What You Can Do

- Browse trending and popular movies
- View movies currently playing in theatres
- Explore highest rated movies
- Search for movies by title
- Discover movies by genre
- Open detailed movie pages
- View cast and crew information
- Open actor/actress profiles and biographies
- Read and submit movie reviews
- Navigate easily with the global back button system
- Enjoy a responsive cinematic-style interface

---

# 📸 Screenshots

| Home | Popular Movies |
| --- | --- |
| ![Home](screenshots/Home.png) | ![Popular Movies](screenshots/Popular%20Movies.png) |

| Search | Discover by Genre |
| --- | --- |
| ![Search](screenshots/Search.png) | ![Discover by Genres](screenshots/Discover%20by%20Genres.png) |

| Highest Rated | Reviews |
| --- | --- |
| ![Highest Rated](screenshots/Highest%20Rated.png) | ![Reviews](screenshots/Reviews.png) |

---

# 🛠 Technologies Used

This project was built with:

- Vue.js 3
- JavaScript
- HTML5
- CSS3
- Bulma CSS
- TMDB API

---

# 🎥 Demo Video

Watch the demo here:  
https://youtu.be/ij1wGNIVuCk

---

# 🚀 Getting Started

## 1. Clone the repository

```bash
git clone https://github.com/wahidpopaldev/MovieRec.git
```

---

## 2. Open the project folder

```bash
cd MovieRec
```

---

## 3. Install all dependencies

```bash
npm install
```

This will install all required node modules for the project.

---

## 4. Add your TMDB API key

Get a free API key from [TMDB](https://www.themoviedb.org/settings/api), then create a `.env.local` file from the template:

```bash
cp .env.example .env.local
```

Open `.env.local` and replace `your_tmdb_api_key_here` with your key. The file is ignored by Git, so your key never gets uploaded.

---

## 5. Start the development server

```bash
npm run serve
```

---

## 6. Open the application in your browser

```bash
http://localhost:8080
```

---

# 🎥 About the API

This application uses data from The Movie Database (TMDB) API.

TMDB API Documentation:  
https://developers.themoviedb.org/3/getting-started/introduction

Movie data, ratings, posters, cast information, and recommendations are all provided by TMDB.

---

# 🎨 Design Notes

The UI was redesigned to feel more modern and cinematic instead of looking like a basic school project.  
A strong focus was placed on:

- cleaner layouts
- consistent spacing
- reusable movie cards
- responsive design
- smoother navigation
- modern dark theme styling

The project was also cleaned up significantly by removing unnecessary code and improving overall structure and readability.

---

# 📌 Future Improvements

Some ideas for future updates include:

- User authentication system
- Saving favorite movies
- Real database for reviews
- Watchlist functionality
- Better mobile navigation
- Pagination and advanced filtering
- Trailer integration
- Light/Dark mode toggle

---

# 👨‍💻 Development Purpose

This project was mainly created to improve frontend development skills and gain more experience working with APIs, Vue.js components, state handling, responsive layouts, and UI/UX improvements.

It also serves as a portfolio project to showcase practical web development skills and the ability to refactor and polish an existing application into a more professional product.

---

# 👥 Credits

MovieRec began as a team project at Ontario Tech University with Andre Alix, Okeke Ebubechukwu, Mitch Nolte, David Dickson and Lirusan Rajkumar. I later redesigned, refactored and polished it into the version in this repository.

---

# 📄 License

This project is intended for educational and portfolio purposes.