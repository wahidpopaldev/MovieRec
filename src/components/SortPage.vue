<template>
  <section id="Review">
    <section class="hero is-dark">
      <div class="hero-body">
        <div class="container">
          <h1 class="title">Top 20 Rated Movies</h1>
          <div class="columns is-multiline">
            <div
              v-for="movie in movies"
              :key="movie.id"
              class="column is-one-fifth"
            >
              <div class="card">
                <div class="card-image">
                  <figure class="image is-2by3">
                    <img
                      :src="getImageUrl(movie.poster_path)"
                      :alt="movie.title" v-on:dblclick="moreInfo(movie.id)"
                    />
                  </figure>
                </div>
                <div class="card-content">
                  <div class="media-content">
                    <p class="title is-6">{{ movie.title }}</p>
                    <p class="subtitle is-7">{{ movie.release_date }}</p>
                  </div>
                  <div class="content">
                    {{ movie.overview }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>
<script>
export default {
  name: "SortPage",
  data() {
    return {
      movies: [],
      apiKey: "b9dfda1d995db256a3b3ae948d044866",
      baseUrl: "https://api.themoviedb.org/3",
    };
  },
  created() {
    this.fetchMovies();
  },
  methods: {
    fetchMovies() {
      fetch(
        `${this.baseUrl}/movie/top_rated?api_key=${this.apiKey}&language=en-US&page=1`
      )
        .then((response) => response.json())
        .then((data) => {
          this.movies = data.results;
        })
        .catch((error) => console.error(error));
    },
    moreInfo(movieID){
        this.$emit("selected", movieID);
    },
    getImageUrl(posterPath) {
      if (!posterPath) {
        return "https://via.placeholder.com/500x750?text=Poster+not+available";
      }
      return `https://image.tmdb.org/t/p/w500${posterPath}`;
    },
  },
};
</script>
