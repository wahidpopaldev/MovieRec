<template>
  <section class="recommended-section">
    <p v-if="loading" class="status-text">Loading recommendation...</p>

    <div v-else class="movie-row" :class="{ reverse: !left }">
      <img
        class="poster"
        :src="poster"
        :alt="title"
        @click="openMovie"
      />

      <div class="movie-images">
        <img v-for="image in backdropImages" :key="image" :src="image" :alt="title" />
      </div>

      <div class="movie-info">
        <h2 @click="openMovie">{{ title }}</h2>

        <p class="meta">
          {{ date }} | {{ language }} | {{ runtime }} min | {{ company }}
        </p>

        <p><strong>Genre:</strong> {{ genre }}</p>
        <p class="description">{{ description }}</p>
        <p><strong>Director:</strong> {{ director || "N/A" }}</p>
        <p><strong>Writer:</strong> {{ writer || "N/A" }}</p>
        <p><strong>Stars:</strong> {{ star || "N/A" }}</p>

        <div class="rating-box">⭐ {{ formatRating(score) }}</div>
      </div>
    </div>
  </section>
</template>

<script>
const recommendedMovies = [
  { id: 8844, pictures: [1, 2, 5, 6] },
  { id: 4233, pictures: [3, 23, 18, 22] },
  { id: 603692, pictures: [3, 11, 5, 10] },
  { id: 299536, pictures: [39, 44, 6, 43] },
  { id: 585, pictures: [4, 12, 6, 18] },
  { id: 4935, pictures: [4, 5, 6, 11] },
  { id: 694, pictures: [4, 11, 12, 13] },
  { id: 19995, pictures: [4, 5, 6, 10] },
  { id: 1891, pictures: [7, 18, 33, 44] },
  { id: 857, pictures: [24, 25, 26, 23] },
];

export default {
  name: "ReccomendedPage",

  props: {
    id: Number,
    left: Boolean,
  },

  data() {
    return {
      movieID: recommendedMovies[this.id].id,
      title: "",
      date: "",
      language: "",
      runtime: "",
      company: "",
      genre: "",
      description: "",
      director: "",
      writer: "",
      star: "",
      score: 0,
      poster: "",
      backdropImages: [],
      loading: true,
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  async mounted() {
    await this.loadRecommendation();
  },

  methods: {
    // Loads one recommended movie for the home page.
    // This section is meant to feel like a featured movie card, not just a plain list item.
    async loadRecommendation() {
      try {
        const movieRes = await fetch(
          `https://api.themoviedb.org/3/movie/${this.movieID}?api_key=${this.apiKey}`
        );
        const movieInfo = await movieRes.json();

        this.title = movieInfo.title || "Untitled Movie";
        this.date = movieInfo.release_date || "N/A";
        this.language = movieInfo.original_language?.toUpperCase() || "N/A";
        this.runtime = movieInfo.runtime || "N/A";
        this.company = movieInfo.production_companies[0]?.name || "N/A";
        this.genre = movieInfo.genres.map((genre) => genre.name).join(", ");
        this.description = movieInfo.overview || "No description available.";
        this.score = movieInfo.vote_average || 0;
        this.poster = movieInfo.poster_path
          ? `https://image.tmdb.org/t/p/w500${movieInfo.poster_path}`
          : "https://via.placeholder.com/500x750?text=No+Poster";

        await this.loadCredits();
        await this.loadBackdrops();
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },

    // Gets the main people connected to the movie.
    async loadCredits() {
      const creditsRes = await fetch(
        `https://api.themoviedb.org/3/movie/${this.movieID}/credits?api_key=${this.apiKey}`
      );
      const credits = await creditsRes.json();

      this.director = credits.crew
        .filter((person) => person.job === "Director")
        .map((person) => person.name)
        .join(", ");

      this.writer = credits.crew
        .filter((person) => person.job === "Screenplay" || person.job === "Writer")
        .map((person) => person.name)
        .join(", ");

      this.star = credits.cast
        .slice(0, 4)
        .map((person) => person.name)
        .join(", ");
    },

    // Loads four backdrop images for the home page visual preview.
    async loadBackdrops() {
      const imagesRes = await fetch(
        `https://api.themoviedb.org/3/movie/${this.movieID}/images?api_key=${this.apiKey}`
      );
      const images = await imagesRes.json();
      const selectedIndexes = recommendedMovies[this.id].pictures;

      this.backdropImages = selectedIndexes
        .map((index) => images.backdrops[index])
        .filter(Boolean)
        .map((image) => `https://image.tmdb.org/t/p/w500${image.file_path}`);
    },

    // Keeps ratings clean, like 8.5 instead of 8.48392.
    formatRating(rating) {
      return Number(rating || 0).toFixed(1);
    },

    // Sends the movie ID to App.vue so the full movie details page can open.
    openMovie() {
      this.$emit("selected", this.movieID);
    },
  },
};
</script>

<style scoped>
.recommended-section {
  background: #303030;
  padding: 35px 20px;
}

.status-text {
  max-width: 1150px;
  margin: 0 auto;
  color: #cbd5e1;
}

.movie-row {
  max-width: 1150px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 230px 1.2fr 1.5fr;
  gap: 28px;
  align-items: center;
  background: #1f2937;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.movie-row.reverse {
  grid-template-columns: 1.5fr 1.2fr 230px;
}

.movie-row.reverse .poster {
  order: 3;
}

.movie-row.reverse .movie-images {
  order: 2;
}

.movie-row.reverse .movie-info {
  order: 1;
}

.poster {
  width: 100%;
  height: 340px;
  object-fit: cover;
  border-radius: 14px;
  cursor: pointer;
}

.movie-images {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.movie-images img {
  width: 100%;
  height: 145px;
  object-fit: cover;
  border-radius: 12px;
  background: #111827;
}

.movie-info {
  color: white;
}

.movie-info h2 {
  font-size: 2rem;
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 8px;
}

.movie-info h2:hover {
  color: #93c5fd;
}

.meta {
  color: #cbd5e1;
  margin-bottom: 10px;
}

.description {
  color: #d1d5db;
  line-height: 1.5rem;
  margin: 14px 0;
}

.rating-box {
  display: inline-block;
  margin-top: 12px;
  background: #111827;
  color: #facc15;
  padding: 10px 16px;
  border-radius: 10px;
  font-weight: bold;
}

@media (max-width: 900px) {
  .movie-row,
  .movie-row.reverse {
    grid-template-columns: 1fr;
  }

  .movie-row.reverse .poster,
  .movie-row.reverse .movie-images,
  .movie-row.reverse .movie-info {
    order: unset;
  }
}
</style>