<template>
  <section class="person-page">
    <div class="container">
      <p v-if="loading" class="status-text">Loading person information...</p>
      <p v-else-if="errorMessage" class="error-text">{{ errorMessage }}</p>

      <div v-else class="person-card">
        <div class="poster-wrapper">
          <img :src="profilePath" :alt="name" />
        </div>

        <div class="person-info">
          <h1>{{ name }}</h1>

          <div class="info-row">
            <span>Birthday</span>
            <strong>{{ birthday }}</strong>
          </div>

          <div class="info-row">
            <span>Birthplace</span>
            <strong>{{ placeOfBirth }}</strong>
          </div>

          <div class="bio-section">
            <h2>Biography</h2>
            <p>{{ biography }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "RatingsPage",

  props: {
    id: String,
  },

  data() {
    return {
      name: "",
      biography: "",
      birthday: "",
      placeOfBirth: "",
      profilePath: "",
      loading: true,
      errorMessage: "",
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
    };
  },

  mounted() {
    this.loadPersonInfo();
  },

  methods: {
    // Loads cast or crew information when the user clicks a person from the movie page.
    async loadPersonInfo() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/person/${this.id}?api_key=${this.apiKey}`
        );

        if (!res.ok) {
          throw new Error("Could not load person information.");
        }

        const personInfo = await res.json();

        this.name = personInfo.name || "Information not available";
        this.biography =
          personInfo.biography || "There is no available biography for this person.";
        this.birthday = personInfo.birthday || "Information not available";
        this.placeOfBirth = personInfo.place_of_birth || "Information not available";
        this.profilePath = personInfo.profile_path
          ? `https://image.tmdb.org/t/p/w500${personInfo.profile_path}`
          : "silhouette.png";
      } catch (error) {
        console.error(error);
        this.errorMessage = "Something went wrong while loading this person.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.person-page {
  background: #303030;
  min-height: 100vh;
  padding: 50px 20px;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
}

.status-text {
  color: #cbd5e1;
}

.error-text {
  color: #fca5a5;
}

.person-card {
  background: #1f2937;
  border-radius: 16px;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 28px;
  padding: 24px;
  color: white;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.poster-wrapper {
  border-radius: 14px;
  overflow: hidden;
  background: #111827;
}

.poster-wrapper img {
  width: 100%;
  height: 430px;
  object-fit: cover;
  display: block;
}

.person-info h1 {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 22px;
}

.info-row {
  background: #111827;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 14px;
}

.info-row span {
  display: block;
  color: #93c5fd;
  font-size: 0.8rem;
  margin-bottom: 5px;
}

.info-row strong {
  color: white;
}

.bio-section {
  margin-top: 24px;
}

.bio-section h2 {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.bio-section p {
  color: #d1d5db;
  line-height: 1.6rem;
}

@media (max-width: 760px) {
  .person-card {
    grid-template-columns: 1fr;
  }

  .poster-wrapper img {
    height: auto;
  }
}
</style>