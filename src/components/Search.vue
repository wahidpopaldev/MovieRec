<template>
  <section class="search-page">
    <div class="container">
      <div class="page-header">
        <h1>Search for a Movie</h1>
        <p>Find movies by title and optionally filter by release year.</p>
      </div>

      <div class="search-card">
        <input
          v-model="query"
          type="text"
          placeholder="Enter movie title..."
          @keyup.enter="submitQuery(true)"
        />

        <button class="advanced-btn" @click="toggleOptionalFields">
          Advanced search options {{ optionalFieldArrow }}
        </button>

        <div v-if="optionalFields" class="advanced-options">
          <label>Release Year</label>
          <select v-model="year">
            <option v-for="option in yearOptions" :key="option">
              {{ option }}
            </option>
          </select>
        </div>

        <button class="search-btn" @click="submitQuery(true)">
          Search
        </button>
      </div>

      <p v-if="loading" class="status-text">Searching movies...</p>
      <p v-else-if="errorMessage" class="error-text">{{ errorMessage }}</p>

      <div v-if="hasSearched && !loading && results.length === 0" class="empty-state">
        No movies found. Try a different title or year.
      </div>

      <div v-if="results.length > 0" class="results-header">
        <h2>
          Results {{ firstResultNumber }} - {{ lastResultNumber }} of {{ numResults }}
        </h2>
      </div>

      <div v-if="results.length > 0" class="movie-grid">
        <div
          v-for="movie in results"
          :key="movie.id"
          class="movie-card"
          @click="openMovie(movie.id)"
        >
          <div class="poster-wrapper">
            <img :src="movie.poster" :alt="movie.title" />
          </div>

          <div class="movie-info">
            <h3>{{ movie.title }}</h3>
            <p class="date">{{ movie.info || "Movie details unavailable" }}</p>
            <p class="overview">{{ movie.overview }}</p>
          </div>
        </div>
      </div>

      <div v-if="results.length > 0" class="pagination">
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
  name: "SearchPage",

  data() {
    return {
      optionalFields: false,
      optionalFieldArrow: "▾",
      yearOptions: ["Any"],
      numPages: 0,
      numResults: 0,
      genres: {},
      results: [],
      query: "",
      year: "Any",
      page: 1,
      loading: false,
      hasSearched: false,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  computed: {
    firstResultNumber() {
      return 20 * (this.page - 1) + 1;
    },

    lastResultNumber() {
      return Math.min(20 * this.page, this.numResults);
    },
  },

  async mounted() {
    await this.loadGenres();
    this.createYearOptions();
  },

  methods: {
    // Loads TMDB genres once so search results can show readable genre names
    // instead of only showing genre ID numbers.
    async loadGenres() {
      try {
        const genreRes = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${this.apiKey}&language=en-US`
        );

        const genreData = await genreRes.json();

        this.genres = Object.assign(
          {},
          ...genreData.genres.map((genre) => ({ [genre.id]: genre.name }))
        );
      } catch (error) {
        console.error(error);
        this.errorMessage = "Could not load movie genres.";
      }
    },

    // Builds the year dropdown from the current year down to the earliest movie era.
    createYearOptions() {
      let currentYear = new Date().getFullYear();

      for (; currentYear > 1878; currentYear--) {
        this.yearOptions.push(currentYear);
      }
    },

    // Shows or hides the advanced year filter.
    toggleOptionalFields() {
      this.optionalFields = !this.optionalFields;
      this.optionalFieldArrow = this.optionalFieldArrow === "▾" ? "▴" : "▾";
    },

    // Searches movies from TMDB. When the user starts a new search, we reset to page 1.
    async submitQuery(newQuery) {
      if (!this.query.trim()) return;

      if (newQuery) {
        this.page = 1;
      }

      this.loading = true;
      this.hasSearched = true;
      this.errorMessage = "";

      try {
        const yearQuery = this.year === "Any" ? "" : `&year=${this.year}`;
        const encodedQuery = encodeURIComponent(this.query.trim());

        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${this.apiKey}&query=${encodedQuery}${yearQuery}&page=${this.page}`
        );

        if (!res.ok) {
          throw new Error("Search request failed.");
        }

        const data = await res.json();
        this.displayResults(data);
      } catch (error) {
        console.error(error);
        this.results = [];
        this.errorMessage = "Something went wrong while searching movies.";
      } finally {
        this.loading = false;
      }
    },

    // Converts the raw TMDB search results into the exact format this page needs.
    displayResults(data) {
      this.numPages = data.total_pages || 0;
      this.numResults = data.total_results || 0;

      this.results = data.results.map((result) => {
        let info = "";

        if (result.release_date) {
          info = result.release_date.slice(0, 4);
        }

        if (result.genre_ids && result.genre_ids.length > 0) {
          if (info !== "") info += " | ";

          info += result.genre_ids
            .map((id) => this.genres[id])
            .filter(Boolean)
            .join(", ");
        }

        return {
          id: result.id,
          title: result.title || "Untitled Movie",
          overview: result.overview || "No overview available.",
          info,
          poster: result.poster_path
            ? `https://image.tmdb.org/t/p/w500${result.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Poster",
        };
      });
    },

    // Loads the previous or next page of the same search.
    loadPage(newPage) {
      if (newPage < 1 || newPage > this.numPages) return;

      this.page = newPage;
      this.submitQuery(false);
      window.scrollTo(0, 0);
    },

    // Sends the clicked movie ID to App.vue so the full movie details page opens.
    openMovie(movieID) {
      this.$emit("selected", movieID);
    },
  },
};
</script>

<style scoped>
.search-page {
  background: #303030;
  min-height: 100vh;
  padding: 50px 20px;
}

.container {
  max-width: 1150px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 30px;
}

.page-header h1 {
  color: white;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 6px;
}

.page-header p {
  color: #cbd5e1;
  margin: 0;
}

.search-card {
  background: #1f2937;
  border-radius: 14px;
  padding: 24px;
  margin-bottom: 35px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.search-card input,
.search-card select {
  width: 100%;
  background: #111827;
  color: white;
  border: 1px solid #374151;
  border-radius: 10px;
  padding: 12px;
  font-size: 1rem;
}

.search-card input:focus,
.search-card select:focus {
  outline: none;
  border-color: #3b82f6;
}

.advanced-btn {
  margin: 14px 0;
  background: none;
  color: #93c5fd;
  border: none;
  font-weight: bold;
  cursor: pointer;
}

.advanced-options {
  margin-bottom: 16px;
}

.advanced-options label {
  color: #93c5fd;
  display: block;
  font-weight: bold;
  margin-bottom: 8px;
}

.search-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 22px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.search-btn:hover {
  background: #2563eb;
}

.status-text,
.empty-state {
  color: #cbd5e1;
  margin-bottom: 24px;
}

.error-text {
  color: #fca5a5;
  margin-bottom: 24px;
}

.results-header h2 {
  color: white;
  font-size: 1.5rem;
  margin-bottom: 24px;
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
  .search-page {
    padding: 35px 15px;
  }
}
</style>