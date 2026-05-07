<template>
  <section class="movie-page">
    <p v-if="loading" class="status-text">Loading movie details...</p>
    <p v-else-if="errorMessage" class="error-text">{{ errorMessage }}</p>

    <div v-else>
      <div class="hero-section" :style="{ backgroundImage: `url(${background})` }">
        <div class="hero-overlay">
          <div class="container hero-grid">
            <img class="main-poster" :src="poster" :alt="title" />

            <div class="movie-details">
              <h1>{{ title }}</h1>
              <p v-if="subline" class="tagline">{{ subline }}</p>

              <div class="meta-grid">
                <div><span>Release Date</span><strong>{{ date }}</strong></div>
                <div><span>Language</span><strong>{{ language }}</strong></div>
                <div><span>Status</span><strong>{{ status }}</strong></div>
                <div><span>Runtime</span><strong>{{ runtime }} min</strong></div>
                <div><span>Company</span><strong>{{ company }}</strong></div>
                <div><span>Budget</span><strong>${{ formatMoney(budget) }}</strong></div>
                <div><span>Revenue</span><strong>${{ formatMoney(revenue) }}</strong></div>
              </div>

              <p class="genres"><strong>Genres:</strong> {{ genre }}</p>
              <p class="description">{{ description }}</p>

              <div class="score-box">
                <div>
                  <span>Score</span>
                  <strong>⭐ {{ formatRating(score) }}</strong>
                </div>
                <div>
                  <span>Trend Score</span>
                  <strong>{{ formatRating(trendScore) }}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cast, crew, and recommendations all stay clickable. -->
      <div class="container content-grid">
        <section class="panel">
          <h2>Cast</h2>

          <div
            v-for="cast in castList"
            :key="cast.id"
            class="person-row"
            @click="openPerson(cast.id)"
          >
            <img :src="cast.picture" :alt="cast.name" />
            <div>
              <strong>{{ cast.name }}</strong>
              <p>{{ cast.character }}</p>
            </div>
          </div>
        </section>

        <section class="panel">
          <h2>Crew</h2>

          <div
            v-for="crew in crewList"
            :key="crew.id + crew.job"
            class="person-row"
            @click="openPerson(crew.id)"
          >
            <img :src="crew.picture" :alt="crew.name" />
            <div>
              <strong>{{ crew.name }}</strong>
              <p>{{ crew.job }}</p>
            </div>
          </div>
        </section>

        <section class="panel recommendations">
          <h2>Recommendations</h2>

          <p v-if="reccomandationList.length === 0" class="empty-text">
            No recommendations available.
          </p>

          <div
            v-for="movie in reccomandationList"
            :key="movie.id"
            class="recommendation-card"
            @click="changeMoviePage(movie.id)"
          >
            <img :src="movie.poster" :alt="movie.name" />

            <div>
              <h3>{{ movie.name }}</h3>
              <p>{{ movie.description }}</p>
              <span>⭐ {{ formatRating(movie.score) }}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>
</template>

<script>
const FALLBACK_PROFILE =
  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

export default {
  name: "MoviePage",

  props: {
    id: String,
  },

  data() {
    return {
      movieID: this.id,
      title: "",
      subline: "",
      background: "",
      poster: "",
      date: "",
      revenue: 0,
      status: "",
      runtime: "",
      description: "",
      trendScore: 0,
      score: 0,
      budget: 0,
      company: "",
      genre: "",
      language: "",
      castList: [],
      crewList: [],
      reccomandationList: [],
      loading: true,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  mounted() {
    this.loadMovie(this.movieID);
  },

  methods: {
    // Loads the selected movie, then loads cast/crew and recommendations.
    // Keeping this in one method makes it easy to refresh the page when a recommendation is clicked.
    async loadMovie(id) {
      this.loading = true;
      this.errorMessage = "";
      this.movieID = id;
      this.castList = [];
      this.crewList = [];
      this.reccomandationList = [];

      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${this.movieID}?api_key=${this.apiKey}`
        );

        if (!res.ok) {
          throw new Error("Could not load movie details.");
        }

        const movieInfo = await res.json();

        this.title = movieInfo.title || "Untitled Movie";
        this.subline = movieInfo.tagline || "";
        this.background = movieInfo.backdrop_path
          ? `https://image.tmdb.org/t/p/original${movieInfo.backdrop_path}`
          : "";
        this.poster = movieInfo.poster_path
          ? `https://image.tmdb.org/t/p/w500${movieInfo.poster_path}`
          : "https://via.placeholder.com/500x750?text=No+Poster";
        this.date = movieInfo.release_date || "N/A";
        this.revenue = movieInfo.revenue || 0;
        this.status = movieInfo.status || "N/A";
        this.runtime = movieInfo.runtime || "N/A";
        this.description = movieInfo.overview || "No description available.";
        this.score = movieInfo.vote_average || 0;
        this.budget = movieInfo.budget || 0;
        this.company = movieInfo.production_companies?.[0]?.name || "N/A";
        this.trendScore = movieInfo.popularity || 0;
        this.language = movieInfo.original_language?.toUpperCase() || "N/A";
        this.genre = movieInfo.genres?.map((genre) => genre.name).join(", ") || "N/A";

        await this.loadCredits();
        await this.loadRecommendations();

        window.scrollTo(0, 0);
      } catch (error) {
        console.error(error);
        this.errorMessage = "Something went wrong while loading this movie.";
      } finally {
        this.loading = false;
      }
    },

    // Loads cast and crew separately so the movie page stays clean and easy to follow.
    async loadCredits() {
      const creditsRes = await fetch(
        `https://api.themoviedb.org/3/movie/${this.movieID}/credits?api_key=${this.apiKey}`
      );
      const castCrew = await creditsRes.json();

      this.castList = (castCrew.cast || []).slice(0, 10).map((cast) => ({
        id: cast.id,
        name: cast.name || "Unknown",
        character: cast.character || "Role unavailable",
        picture: cast.profile_path
          ? `https://image.tmdb.org/t/p/w185${cast.profile_path}`
          : FALLBACK_PROFILE,
      }));

      this.crewList = (castCrew.crew || []).slice(0, 10).map((crew) => ({
        id: crew.id,
        name: crew.name || "Unknown",
        job: crew.job || "Job unavailable",
        picture: crew.profile_path
          ? `https://image.tmdb.org/t/p/w185${crew.profile_path}`
          : FALLBACK_PROFILE,
      }));
    },

    // Loads movies recommended by TMDB based on the current movie.
    async loadRecommendations() {
      const recRes = await fetch(
        `https://api.themoviedb.org/3/movie/${this.movieID}/recommendations?api_key=${this.apiKey}&page=1`
      );
      const recData = await recRes.json();

      this.reccomandationList = (recData.results || []).slice(0, 4).map((movie) => ({
        id: movie.id,
        name: movie.title || movie.original_title || "Untitled Movie",
        score: movie.vote_average || 0,
        poster: movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : "https://via.placeholder.com/500x750?text=No+Poster",
        description: movie.overview || "No description available.",
      }));
    },

    // Opens a recommended movie on the same movie details page.
    changeMoviePage(id) {
      this.loadMovie(id);
    },

    // Opens the person details page. App.vue handles the actual page switch.
    openPerson(personID) {
      this.$emit("selected", personID);
    },

    // Formats ratings consistently across the app.
    formatRating(value) {
      return Number(value || 0).toFixed(1);
    },

    // Makes large money numbers easier to read.
    formatMoney(value) {
      return Number(value || 0).toLocaleString();
    },
  },
};
</script>

<style scoped>
.movie-page {
  background: #303030;
  min-height: 100vh;
}

.status-text,
.error-text {
  padding: 50px 20px;
  max-width: 1150px;
  margin: 0 auto;
  color: #cbd5e1;
}

.error-text {
  color: #fca5a5;
}

.container {
  max-width: 1150px;
  margin: 0 auto;
}

.hero-section {
  background-size: cover;
  background-position: center;
}

.hero-overlay {
  background: linear-gradient(
    90deg,
    rgba(17, 24, 39, 0.96),
    rgba(17, 24, 39, 0.84),
    rgba(17, 24, 39, 0.65)
  );
  padding: 50px 20px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 30px;
  align-items: start;
}

.main-poster {
  width: 100%;
  border-radius: 14px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.5);
}

.movie-details {
  color: white;
}

.movie-details h1 {
  font-size: 2.4rem;
  font-weight: bold;
  margin-bottom: 8px;
}

.tagline {
  color: #cbd5e1;
  font-style: italic;
  margin-bottom: 22px;
}

.meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 14px;
  margin-bottom: 20px;
}

.meta-grid div,
.score-box div {
  background: #1f2937;
  border-radius: 12px;
  padding: 14px;
}

.meta-grid span,
.score-box span {
  display: block;
  color: #93c5fd;
  font-size: 0.8rem;
  margin-bottom: 5px;
}

.meta-grid strong {
  color: white;
}

.genres {
  margin-bottom: 14px;
  color: white;
}

.description {
  color: #d1d5db;
  line-height: 1.6rem;
  margin-bottom: 20px;
}

.score-box {
  display: flex;
  gap: 14px;
}

.score-box strong {
  color: #facc15;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1.4fr;
  gap: 25px;
  padding: 35px 20px;
}

.panel {
  background: #1f2937;
  border-radius: 14px;
  padding: 20px;
  color: white;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.panel h2 {
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 18px;
}

.empty-text {
  color: #cbd5e1;
}

.person-row {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
  cursor: pointer;
  background: #111827;
  padding: 10px;
  border-radius: 10px;
  transition: 0.2s ease;
}

.person-row:hover {
  background: #374151;
}

.person-row img {
  width: 55px;
  height: 75px;
  object-fit: cover;
  border-radius: 8px;
}

.person-row p {
  color: #cbd5e1;
  font-size: 0.8rem;
}

.recommendation-card {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 14px;
  background: #111827;
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 14px;
  cursor: pointer;
  transition: 0.2s ease;
}

.recommendation-card:hover {
  background: #374151;
}

.recommendation-card img {
  width: 110px;
  height: 160px;
  object-fit: cover;
  border-radius: 10px;
}

.recommendation-card h3 {
  color: white;
  font-weight: bold;
  margin-bottom: 6px;
}

.recommendation-card p {
  color: #d1d5db;
  font-size: 0.78rem;
  line-height: 1.25rem;
  height: 3.75rem;
  overflow: hidden;
  margin-bottom: 8px;
}

.recommendation-card span {
  color: #facc15;
  font-weight: bold;
}

@media (max-width: 900px) {
  .hero-grid,
  .content-grid {
    grid-template-columns: 1fr;
  }
}
</style>