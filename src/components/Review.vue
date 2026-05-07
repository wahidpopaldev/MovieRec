<template>
  <section class="review-page">
    <div class="container">
      <div class="page-header">
        <h1>Movie Reviews</h1>
        <p>Share your thoughts about movies you watched.</p>
      </div>

      <div class="review-card">
        <h2>Add a Review</h2>

        <form @submit.prevent="submitReview">
          <div class="field">
            <label>Name</label>
            <input v-model="name" type="text" placeholder="Your name" required />
          </div>

          <div class="field">
            <label>Movie Name</label>
            <input v-model="movieName" type="text" placeholder="Movie title" required />
          </div>

          <div class="field">
            <label>Review</label>
            <textarea v-model="reviewText" placeholder="Write your review..." required></textarea>
          </div>

          <button type="submit" class="submit-btn">Submit Review</button>
        </form>
      </div>

      <div class="reviews-section">
        <h2>Reviews</h2>

        <p v-if="reviews.length === 0" class="empty-text">
          No reviews yet. Be the first to add one.
        </p>

        <div v-for="review in reviews" :key="review.id" class="review-item">
          <h3>{{ review.movieName }}</h3>
          <p class="reviewer">By {{ review.name }} • {{ review.date }}</p>
          <p class="review-text">{{ review.reviewText }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "ReviewPage",

  data() {
    return {
      name: "",
      movieName: "",
      reviewText: "",
      reviews: [],
    };
  },

  mounted() {
    this.loadSavedReviews();
  },

  methods: {
    // Load reviews from localStorage so they do not disappear after refresh.
    loadSavedReviews() {
      const savedReviews = localStorage.getItem("movieReviews");

      if (savedReviews) {
        this.reviews = JSON.parse(savedReviews);
      }
    },

    // Save the current reviews list into the browser.
    saveReviews() {
      localStorage.setItem("movieReviews", JSON.stringify(this.reviews));
    },

    // Creates a new review card and clears the form after submitting.
    submitReview() {
      if (!this.name.trim() || !this.movieName.trim() || !this.reviewText.trim()) {
        return;
      }

      const review = {
        id: Date.now(),
        name: this.name.trim(),
        movieName: this.movieName.trim(),
        reviewText: this.reviewText.trim(),
        date: new Date().toLocaleDateString(),
      };

      this.reviews.unshift(review);
      this.saveReviews();

      this.name = "";
      this.movieName = "";
      this.reviewText = "";
    },
  },
};
</script>

<style scoped>
.review-page {
  background: #303030;
  min-height: 100vh;
  padding: 50px 20px;
}

.container {
  max-width: 900px;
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

.review-card,
.review-item {
  background: #1f2937;
  border-radius: 14px;
  padding: 24px;
  color: white;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

.review-card {
  margin-bottom: 40px;
}

.review-card h2,
.reviews-section h2 {
  color: white;
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 20px;
}

.field {
  margin-bottom: 18px;
}

.field label {
  display: block;
  color: #93c5fd;
  font-weight: bold;
  margin-bottom: 8px;
}

.field input,
.field textarea {
  width: 100%;
  background: #111827;
  color: white;
  border: 1px solid #374151;
  border-radius: 10px;
  padding: 12px;
  font-size: 1rem;
}

.field textarea {
  min-height: 120px;
  resize: vertical;
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: #3b82f6;
}

.submit-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 22px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.submit-btn:hover {
  background: #2563eb;
}

.empty-text {
  color: #cbd5e1;
}

.review-item {
  margin-bottom: 18px;
}

.review-item h3 {
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 4px;
}

.reviewer {
  color: #93c5fd;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.review-text {
  color: #d1d5db;
  line-height: 1.5rem;
}

@media (max-width: 768px) {
  .review-page {
    padding: 35px 15px;
  }
}
</style>