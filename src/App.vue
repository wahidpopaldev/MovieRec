<template>
  <header>
    <nav class="navbar is-dark">
      <div class="navbar-brand">
        <a class="navbar-item">
          <img
            class="logo"
            src="home.png"
            alt="MovieRec home logo"
            @click="goToPage('Home')"
          />
        </a>
      </div>

      <div class="navbar-menu is-dark" id="nav-links">
        <div class="navbar-start">
          <a class="navbar-item" @click="goToPage('ProfilePage')">My Profile</a>
          <a class="navbar-item" @click="goToPage('NowPlaying')">Now Playing</a>
          <a class="navbar-item" @click="goToPage('PopularPage')">Popular Movies</a>
          <a class="navbar-item" @click="goToPage('SortPage')">Highest Rated</a>
          <a class="navbar-item" @click="goToPage('Genres')">Discover by Genres</a>
          <a class="navbar-item" @click="goToPage('Review')">Reviews</a>
          <a class="navbar-item" @click="goToPage('Search')">Search</a>
        </div>
      </div>
    </nav>
  </header>

  <!-- One global back button for the whole app.
       This keeps the user from getting stuck after opening movie/person pages. -->
  <button v-if="pageHistory.length > 0" class="global-back-btn" @click="goBack">
    ← Back
  </button>

  <div v-if="pageMode === 'Home'">
    <section class="hero-section">
      <div class="hero-content">
        <p class="eyebrow">MovieRec.com</p>
        <h1>Discover Movies You’ll Love</h1>
        <p>Search movies, explore genres, view ratings, and find your next favorite film.</p>
        <button class="primary-btn" @click="goToPage('Search')">Start Searching</button>
      </div>
    </section>

    <!-- Home page movie recommendations. 
         Each card sends the movie ID back here when clicked. -->
    <ReccomendedPage :id="rec1" :left="true" @selected="toMoviePage" />
    <ReccomendedPage :id="rec2" :left="false" @selected="toMoviePage" />
    <ReccomendedPage :id="rec3" :left="true" @selected="toMoviePage" />
    <ReccomendedPage :id="rec4" :left="false" @selected="toMoviePage" />
    <ReccomendedPage :id="rec5" :left="true" @selected="toMoviePage" />
  </div>

  <MoviePage v-if="pageMode === 'MoviePage'" :id="id" @selected="toRatingsPage" />
  <RatingPage v-if="pageMode === 'RatingPage'" :id="id" />
  <PopularPage v-if="pageMode === 'PopularPage'" @selected="toMoviePage" />
  <Review v-if="pageMode === 'Review'" />
  <Search v-if="pageMode === 'Search'" @selected="toMoviePage" />
  <SortPage v-if="pageMode === 'SortPage'" @selected="toMoviePage" />
  <InTheatres v-if="pageMode === 'NowPlaying'" @selected="toMoviePage" />
  <ProfilePage v-if="pageMode === 'ProfilePage'" @selected="toMoviePage" />
  <Genre v-if="pageMode === 'Genres'" @selected="toMoviePage" />
</template>

<script>
import ReccomendedPage from "./components/ReccomendedPage.vue";
import MoviePage from "./components/MoviePage.vue";
import RatingPage from "./components/RatingsPage.vue";
import PopularPage from "./components/PopularPage.vue";
import Review from "./components/Review.vue";
import Search from "./components/Search.vue";
import SortPage from "./components/SortPage.vue";
import InTheatres from "./components/NowPlaying.vue";
import ProfilePage from "./components/ProfilePage.vue";
import Genre from "./components/Genre.vue";

// Pick 5 random recommendation sections for the home page.
// This keeps the home page feeling a little different each time the app loads.
let generatedNumbers = [];

while (generatedNumbers.length < 5) {
  const randNum = Math.floor(Math.random() * 10);

  if (!generatedNumbers.includes(randNum)) {
    generatedNumbers.push(randNum);
  }
}

export default {
  name: "App",

  components: {
    ReccomendedPage,
    MoviePage,
    RatingPage,
    PopularPage,
    Review,
    Search,
    InTheatres,
    ProfilePage,
    Genre,
    SortPage,
  },

  data() {
    return {
      rec1: generatedNumbers[0],
      rec2: generatedNumbers[1],
      rec3: generatedNumbers[2],
      rec4: generatedNumbers[3],
      rec5: generatedNumbers[4],

      // The selected movie/person ID is passed into MoviePage or RatingsPage.
      id: "1892",

      // This project uses simple page switching instead of Vue Router.
      pageMode: "Home",

      // Stores previous pages so the global Back button works across the app.
      pageHistory: [],
    };
  },

  methods: {
    // Save where the user currently is before moving to another page.
    saveHistory() {
      this.pageHistory.push({
        pageMode: this.pageMode,
        id: this.id,
      });
    },

    // Main navigation for navbar links and buttons.
    goToPage(page) {
      if (this.pageMode === page) return;

      this.saveHistory();
      this.pageMode = page;
      window.scrollTo(0, 0);
    },

    // Open the movie details page when a movie card/poster is clicked.
    toMoviePage(movieID) {
      this.saveHistory();
      this.id = String(movieID);
      this.pageMode = "MoviePage";
      window.scrollTo(0, 0);
    },

    // Open the person details page when cast or crew is clicked.
    toRatingsPage(personID) {
      this.saveHistory();
      this.id = String(personID);
      this.pageMode = "RatingPage";
      window.scrollTo(0, 0);
    },

    // Return to the previous page and restore the previous selected ID.
    goBack() {
      const previousPage = this.pageHistory.pop();

      if (previousPage) {
        this.pageMode = previousPage.pageMode;
        this.id = previousPage.id;
        window.scrollTo(0, 0);
      }
    },
  },
};
</script>

<style>
body {
  margin: 0;
  background: #111827;
  font-family: Arial, Helvetica, sans-serif;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 100;

  padding: 0.7rem 1.5rem;

  min-height: 100px;

  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
}

.navbar-item {
  font-weight: 600;
  transition: 0.2s ease;
}

.navbar-item:hover {
  background: #2563eb !important;
  color: white !important;
  border-radius: 8px;
}

.logo {
  cursor: pointer;

  width: 60px !important;
  height: 60px !important;

  max-height: none !important;
  max-width: none !important;

  object-fit: contain;

  filter: drop-shadow(0 0 12px rgba(59, 130, 246, 0.5));

  transition: 0.25s ease;
}

.logo:hover {
  transform: scale(1.05);
}


.hero-section {
  min-height: 420px;
  background: linear-gradient(135deg, #0f172a, #1e3a8a, #111827);
  color: white;
  display: flex;
  align-items: center;
  padding: 4rem 3rem;
}

.hero-content {
  max-width: 750px;
}

.eyebrow {
  color: #93c5fd;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.hero-content h1 {
  font-size: 4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.25rem;
  color: #dbeafe;
  margin-bottom: 2rem;
}

.primary-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.9rem 1.4rem;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.primary-btn:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.global-back-btn {
  position: fixed;
  top: 110px;
  left: 25px;
  z-index: 200;
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 999px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.global-back-btn:hover {
  background: #2563eb;
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.6rem;
  }

  .hero-section {
    padding: 3rem 1.5rem;
  }
}
</style>