<template>
  <section class="now-playing-page">
    <div class="container">
      <div class="page-header">
        <h1>In Cinemas Now</h1>
        <p v-if="startingDate && endingDate">
          Showing movies from {{ startingDate }} to {{ endingDate }}
        </p>
      </div>

      <p v-if="loading" class="status-text">Loading movies in cinemas...</p>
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
    </div>
  </section>
</template>

<script>
export default {
  name: "NowPlaying",

  data() {
    return {
      startingDate: "",
      endingDate: "",
      movies: [],
      loading: true,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  mounted() {
    this.loadNowPlayingMovies();
  },

  methods: {
    // Loads movies that are currently playing in cinemas.
    async loadNowPlayingMovies() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${this.apiKey}&language=en-US&page=1`
        );

        if (!res.ok) {
          throw new Error("Could not load now-playing movies.");
        }

        const data = await res.json();

        this.startingDate = data.dates?.minimum || "";
        this.endingDate = data.dates?.maximum || "";
        this.movies = (data.results || []).slice(0, 20);
      } catch (error) {
        console.error(error);
        this.errorMessage = "Something went wrong while loading movies.";
      } finally {
        this.loading = false;
      }
    },

    // Creates the full poster URL and gives a fallback when no poster exists.
    getImageUrl(path) {
      if (!path) {
        return "https://via.placeholder.com/500x750?text=No+Poster";
      }

      return `https://image.tmdb.org/t/p/w500${path}`;
    },

    // Shows ratings cleanly with one decimal place.
    formatRating(rating) {
      return Number(rating || 0).toFixed(1);
    },

    // Makes language codes look clean, for example "en" becomes "EN".
    formatLanguage(language) {
      return language ? language.toUpperCase() : "N/A";
    },

    // Sends the selected movie ID to App.vue so the full movie page opens.
    openMovie(movieID) {
      this.$emit("selected", movieID);
    },
  },
};
</script>

<style scoped>
.now-playing-page {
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

@media (max-width: 768px) {
  .now-playing-page {
    padding: 35px 15px;
  }
}
</style>