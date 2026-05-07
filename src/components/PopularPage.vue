<template>
  <section class="popular-page">
    <div class="container">
      <div class="page-header">
        <h1>Popular Movies Trending Right Now</h1>
        <p>See what movies and shows are currently popular on TMDB.</p>
      </div>

      <p v-if="loading" class="status-text">Loading popular titles...</p>
      <p v-else-if="errorMessage" class="error-text">{{ errorMessage }}</p>

      <div v-else class="movie-grid">
        <div
          v-for="movie in visibleMovies"
          :key="movie.id"
          class="movie-card"
          @click="openMovie(movie.id)"
        >
          <div class="poster-wrapper">
            <img :src="getImageUrl(movie.poster_path)" :alt="movie.title || movie.name" />
            <div class="rating">{{ formatRating(movie.vote_average) }}</div>
          </div>

          <div class="movie-info">
            <h3>{{ movie.title || movie.name || "Untitled" }}</h3>
            <p class="date">{{ movie.release_date || movie.first_air_date || "Date unavailable" }}</p>
            <p class="overview">{{ movie.overview || "No overview available." }}</p>
          </div>
        </div>
      </div>

      <div class="load-wrapper" v-if="!loading && visibleCount < movies.length">
        <button class="load-btn" @click="loadMore">Load More</button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "PopularPage",

  data() {
    return {
      movies: [],
      visibleCount: 10,
      loading: true,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  computed: {
    visibleMovies() {
      return this.movies.slice(0, this.visibleCount);
    },
  },

  mounted() {
    this.loadPopularMovies();
  },

  methods: {
    // Loads trending titles from TMDB. This page starts with 10 cards,
    // then the user can reveal more with the Load More button.
    async loadPopularMovies() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/all/day?api_key=${this.apiKey}`
        );

        if (!res.ok) {
          throw new Error("Could not load popular movies.");
        }

        const data = await res.json();
        this.movies = data.results || [];
      } catch (error) {
        console.error(error);
        this.errorMessage = "Something went wrong while loading popular titles.";
      } finally {
        this.loading = false;
      }
    },

    // Builds the poster URL, with a fallback in case TMDB has no image.
    getImageUrl(path) {
      if (!path) {
        return "https://via.placeholder.com/500x750?text=No+Poster";
      }

      return `https://image.tmdb.org/t/p/w500${path}`;
    },

    // Keeps ratings readable and consistent across the app.
    formatRating(rating) {
      return Number(rating || 0).toFixed(1);
    },

    // Shows five more cards at a time.
    loadMore() {
      this.visibleCount += 5;
    },

    // Sends the movie ID to App.vue so the details page can open.
    openMovie(movieID) {
      this.$emit("selected", movieID);
    },
  },
};
</script>

<style scoped>
.popular-page {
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

.load-wrapper {
  text-align: center;
  margin-top: 35px;
}

.load-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 12px 22px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.load-btn:hover {
  background: #dc2626;
}

@media (max-width: 768px) {
  .popular-page {
    padding: 35px 15px;
  }
}
</style>