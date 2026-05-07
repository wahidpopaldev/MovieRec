<template>
  <section class="sort-page">
    <div class="container">
      <div class="page-header">
        <h1>Top 20 Rated Movies</h1>
        <p>Explore highly rated movies based on TMDB audience ratings.</p>
      </div>

      <p v-if="loading" class="status-text">Loading top rated movies...</p>
      <p v-else-if="errorMessage" class="error-text">{{ errorMessage }}</p>

      <div v-else class="movie-grid">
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
            <h3>{{ movie.title }}</h3>
            <p class="date">{{ movie.release_date || "Release date unavailable" }}</p>
            <p class="overview">
              {{ movie.overview || "No overview available for this movie." }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "SortPage",

  data() {
    return {
      movies: [],
      loading: true,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
      baseUrl: "https://api.themoviedb.org/3",
    };
  },

  created() {
    this.fetchTopRatedMovies();
  },

  methods: {
    // Gets the top rated movies from TMDB when the page loads.
    // I keep this in one method so the page is easier to understand and maintain.
    async fetchTopRatedMovies() {
      try {
        const response = await fetch(
          `${this.baseUrl}/movie/top_rated?api_key=${this.apiKey}&language=en-US&page=1`
        );

        if (!response.ok) {
          throw new Error("Could not load top rated movies.");
        }

        const data = await response.json();

        // TMDB already sends top-rated movies, but sorting again keeps the page safe
        // in case the API order ever changes.
        this.movies = data.results
          .slice(0, 20)
          .sort((a, b) => b.vote_average - a.vote_average);
      } catch (error) {
        console.error(error);
        this.errorMessage = "Something went wrong while loading movies.";
      } finally {
        this.loading = false;
      }
    },

    // Builds a full poster URL. If a movie has no poster, show a clean placeholder.
    getImageUrl(posterPath) {
      if (!posterPath) {
        return "https://via.placeholder.com/500x750?text=No+Poster";
      }

      return `https://image.tmdb.org/t/p/w500${posterPath}`;
    },

    // Keeps ratings clean and consistent, for example 8.7 instead of 8.719.
    formatRating(rating) {
      return Number(rating || 0).toFixed(1);
    },

    // Sends the selected movie ID to App.vue so the full movie details page can open.
    openMovie(movieID) {
      this.$emit("selected", movieID);
    },
  },
};
</script>

<style scoped>
.sort-page {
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
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 6px;
}

.page-header p {
  color: #cbd5e1;
  margin: 0;
}

.status-text,
.error-text {
  color: #cbd5e1;
  font-size: 1rem;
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

@media (max-width: 768px) {
  .sort-page {
    padding: 35px 15px;
  }
}
</style>