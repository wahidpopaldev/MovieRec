<template>
  <section class="genre-page">
    <div class="container">
      <div class="page-header">
        <h1>Discover Movies by Genre</h1>
        <p>Choose a genre and explore related movies from TMDB.</p>
      </div>

      <div class="genre-controls">
        <select v-model="currentGenreID">
          <option disabled value="">Select a genre</option>
          <option v-for="genre in genreList" :key="genre.id" :value="genre.id">
            {{ genre.name }}
          </option>
        </select>

        <button @click="searchByGenre">Search</button>
      </div>

      <p v-if="currentGenreName !== 'None'" class="current-search">
        Currently searching: {{ currentGenreName }}
      </p>

      <p v-if="loading" class="status-text">Loading movies...</p>
      <p v-else-if="errorMessage" class="error-text">{{ errorMessage }}</p>

      <div v-if="showResults && !loading" class="movie-grid">
        <div
          v-for="movie in movies"
          :key="movie.id"
          class="movie-card"
          @click="openMovie(movie.id)"
        >
          <div class="poster-wrapper">
            <img :src="getImageUrl(movie.poster_path)" :alt="movie.title" />
            <div class="rating">{{ formatRating(movie.vote_average) }}</div>
          </div>

          <div class="movie-info">
            <h3>{{ movie.title || "Untitled Movie" }}</h3>
            <p class="date">
              {{ movie.release_date || "Date unavailable" }}
              |
              {{ formatLanguage(movie.original_language) }}
            </p>
            <p class="overview">{{ movie.overview || "No overview available." }}</p>
          </div>
        </div>
      </div>

      <div v-if="showResults && !loading" class="pagination">
        <button :disabled="page === 1" @click="loadPage(page - 1)">
          Previous
        </button>

        <span>Page {{ page }} of {{ numPages }}</span>

        <button :disabled="page === numPages" @click="loadPage(page + 1)">
          Next
        </button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "GenresPage",

  data() {
    return {
      genreList: [],
      currentGenreName: "None",
      currentGenreID: "",
      showResults: false,
      movies: [],
      page: 1,
      numPages: 0,
      loading: false,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  mounted() {
    this.loadGenres();
  },

  methods: {
    // Loads the genre dropdown once when the page opens.
    async loadGenres() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${this.apiKey}&language=en-US`
        );

        if (!res.ok) {
          throw new Error("Could not load genres.");
        }

        const data = await res.json();
        this.genreList = data.genres || [];
      } catch (error) {
        console.error(error);
        this.errorMessage = "Something went wrong while loading genres.";
      }
    },

    // Starts a fresh genre search from page 1.
    searchByGenre() {
      if (!this.currentGenreID) return;

      const selectedGenre = this.genreList.find(
        (genre) => genre.id === this.currentGenreID
      );

      this.currentGenreName = selectedGenre?.name || "Selected Genre";
      this.page = 1;
      this.loadRelatedMovies();
    },

    // Loads movies that belong to the selected genre.
    async loadRelatedMovies() {
      this.loading = true;
      this.errorMessage = "";

      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${this.apiKey}&with_genres=${this.currentGenreID}&page=${this.page}`
        );

        if (!res.ok) {
          throw new Error("Could not load movies for this genre.");
        }

        const data = await res.json();

        this.movies = data.results || [];
        this.numPages = Math.min(data.total_pages || 0, 500);
        this.showResults = true;
      } catch (error) {
        console.error(error);
        this.movies = [];
        this.errorMessage = "Something went wrong while loading movies.";
      } finally {
        this.loading = false;
      }
    },

    // Moves between result pages for the selected genre.
    loadPage(newPage) {
      if (newPage < 1 || newPage > this.numPages) return;

      this.page = newPage;
      this.loadRelatedMovies();
      window.scrollTo(0, 0);
    },

    // Builds the movie poster URL with a fallback image.
    getImageUrl(path) {
      if (!path) {
        return "https://via.placeholder.com/500x750?text=No+Poster";
      }

      return `https://image.tmdb.org/t/p/w500${path}`;
    },

    // Keeps ratings consistent across the app.
    formatRating(rating) {
      return Number(rating || 0).toFixed(1);
    },

    // Formats language codes like "en" into "EN".
    formatLanguage(language) {
      return language ? language.toUpperCase() : "N/A";
    },

    // Sends the movie ID to App.vue so the details page can open.
    openMovie(movieID) {
      this.$emit("selected", movieID);
    },
  },
};
</script>

<style scoped>
.genre-page {
  background: #303030;
  min-height: 100vh;
  padding: 50px 20px;
}

.container {
  max-width: 1150px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h1 {
  color: white;
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 6px;
}

.page-header p,
.current-search {
  color: #cbd5e1;
  margin: 0 0 24px 0;
}

.genre-controls {
  display: flex;
  gap: 14px;
  margin-bottom: 24px;
}

.genre-controls select {
  width: 240px;
  padding: 12px;
  border-radius: 10px;
  border: none;
  font-weight: bold;
  background: white;
}

.genre-controls button {
  background: #ef4444;
  color: white;
  border: none;
  padding: 12px 22px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.genre-controls button:hover {
  background: #dc2626;
}

.status-text {
  color: #cbd5e1;
}

.error-text {
  color: #fca5a5;
}

.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 25px;
}

.movie-card {
  background: #1f2937;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  transition: 0.25s ease;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.movie-card:hover {
  transform: translateY(-6px);
}

.poster-wrapper {
  position: relative;
  height: 310px;
  overflow: hidden;
}

.poster-wrapper img {
  width: 100%;
  height: 310px;
  object-fit: cover;
  object-position: top;
  display: block;
}

.rating {
  position: absolute;
  top: 10px;
  left: 10px;
  background: white;
  color: black;
  font-size: 1rem;
  font-weight: bold;
  padding: 5px 9px;
  border-radius: 8px;
}

.movie-info {
  padding: 12px 14px 14px;
  color: white;
  height: 150px;
}

.movie-info h3 {
  font-size: 0.9rem;
  font-weight: bold;
  line-height: 1.15rem;
  height: 2.3rem;
  overflow: hidden;
  margin: 0 0 5px 0;
}

.date {
  color: #cbd5e1;
  font-size: 0.8rem;
  margin: 0 0 6px 0;
}

.overview {
  color: #d1d5db;
  font-size: 0.78rem;
  line-height: 1.25rem;
  height: 3.75rem;
  overflow: hidden;
  margin: 0;
}

.pagination {
  margin-top: 35px;
  display: flex;
  justify-content: center;
  gap: 18px;
  align-items: center;
  color: white;
}

.pagination button {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.pagination button:disabled {
  background: #6b7280;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .genre-page {
    padding: 35px 15px;
  }

  .genre-controls {
    flex-direction: column;
  }

  .genre-controls select,
  .genre-controls button {
    width: 100%;
  }
}
</style>