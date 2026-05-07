<template>
  <section class="profile-page">
    <div class="container">
      <div class="page-header">
        <h1>My Profile</h1>
        <p>View your profile information and personal movie list.</p>
      </div>

      <div class="profile-card">
        <h2>Profile Information</h2>

        <div class="info-grid">
          <div>
            <span>Name</span>
            <strong>{{ fullName }}</strong>
          </div>

          <div>
            <span>Email</span>
            <strong>{{ email }}</strong>
          </div>

          <div>
            <span>City</span>
            <strong>{{ address }}</strong>
          </div>
        </div>
      </div>

      <div class="watchlist-header">
        <h2>My Movie List ❤</h2>
        <p>A sample watchlist built from trending movies.</p>
      </div>

      <p v-if="loading" class="status-text">Loading your movie list...</p>
      <p v-else-if="errorMessage" class="error-text">{{ errorMessage }}</p>

      <div v-else class="movie-grid">
        <div
          v-for="movie in movieList"
          :key="movie.id"
          class="movie-card"
          @click="openMovie(movie.id)"
        >
          <div class="poster-wrapper">
            <img :src="movie.poster" :alt="movie.title" />
          </div>

          <div class="movie-info">
            <h3>{{ movie.title }}</h3>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "ProfilePage",

  data() {
    return {
      // Demo profile data. In a future version, this could come from login/authentication.
      fullName: "Demo User",
      email: "demo@gmail.com",
      address: "Oshawa, ON",

      movieList: [],
      loading: true,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  mounted() {
    this.loadMovieList();
  },

  methods: {
    // Loads a sample watchlist from trending movies so the profile page has real content.
    async loadMovieList() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/all/day?api_key=${this.apiKey}`
        );

        if (!res.ok) {
          throw new Error("Could not load profile movie list.");
        }

        const data = await res.json();

        this.movieList = data.results.slice(0, 10).map((movie) => ({
          id: movie.id,
          title: movie.title || movie.name || "Untitled Movie",
          poster: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Poster",
        }));
      } catch (error) {
        console.error(error);
        this.errorMessage = "Something went wrong while loading your movie list.";
      } finally {
        this.loading = false;
      }
    },

    // Sends the selected movie ID to App.vue so the full movie details page opens.
    openMovie(movieID) {
      this.$emit("selected", movieID);
    },
  },
};
</script>

<style scoped>
.profile-page {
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

.page-header p,
.watchlist-header p {
  color: #cbd5e1;
  margin: 0 0 30px 0;
}

.profile-card {
  background: #1f2937;
  border-radius: 14px;
  padding: 24px;
  color: white;
  margin-bottom: 40px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.profile-card h2,
.watchlist-header h2 {
  color: white;
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 20px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.info-grid div {
  background: #111827;
  padding: 16px;
  border-radius: 12px;
}

.info-grid span {
  display: block;
  color: #93c5fd;
  font-size: 0.8rem;
  margin-bottom: 6px;
}

.info-grid strong {
  color: white;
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
  padding: 12px 14px;
  color: white;
  height: 70px;
}

.movie-info h3 {
  font-size: 0.9rem;
  font-weight: bold;
  line-height: 1.15rem;
  height: 2.3rem;
  overflow: hidden;
  margin: 0;
}

@media (max-width: 768px) {
  .profile-page {
    padding: 35px 15px;
  }
}
</style>