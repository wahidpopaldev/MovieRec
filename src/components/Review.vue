
<template>
  <div class="review-page">
    <div class="review-form">
      <h2>Write a Review</h2>
      <form @submit.prevent="submitReview">
        <div class="form-group">
          <label for="Name">Name</label>
          <input type="text" id="Name" v-model="Name" />
        </div>
        <div class="form-group">
          <label for="Review">Review</label>
          <textarea id="Review" v-model="Review"></textarea>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
    <div class="reviews">
      <h2>Reviews</h2>
      <ul>
        <li v-for="review in reviews" :key="review.id">
          <p><strong>{{ review.name }}</strong></p>
          <p>Review: {{ review.Review}}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "ReviewPage",
  data() {
    return {
      Name: "",
      Review: "",
      reviews: [],
    };
  },
  methods: {
    submitReview() {
      if (this.Name  && this.Review) {
        const review = {
          Name: this.Name,
          Review: this.Review,
        };
        this.reviews.push(review);
        this.Name = "";
        this.Review = "";
      }
    },
  },
};
</script>

<style scoped>
.review-page {
  max-width: 800px;
  margin: 0 auto;
}

.movie-details {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 10px;
}

textarea {
  height: 100px;
}

button {
  margin-top: 10px;
}

.reviews {
  margin-top: 30px;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  margin-bottom: 20px;
}

</style>
