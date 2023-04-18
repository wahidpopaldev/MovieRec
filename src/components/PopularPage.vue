<template>
    <section id="PopularPage">
      <section class = "hero is-dark">
      </section>
    </section>
    <p>Here are some Popular titles Trending right now!</p>
    <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-bind:src="poster">
              </div>
    <p><strong>Title: </strong>{{ title }}</p>
    <p><strong>Overview: </strong>{{ overview }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate }}</p>
    </div>
  </section>



     
  </template>

  <script>
export default {
  name: "PopularPage",
  data(){
    return{
    title: "",
    overview: "",
    poster: "",
    releaseDate: "",
    vote: ""
    }
  },
  async mounted(){
    const res = await fetch("https://api.themoviedb.org/3/trending/all/day?api_key=b9dfda1d995db256a3b3ae948d044866")
    const trendingInfo = await res.json();
    console.log("Below is trending info");
    console.log(trendingInfo.results[0]);
    // for (int i =0; i<10; i++){
    this.title = trendingInfo.results[0].title;
    this.overview = trendingInfo.results[0].overview;
    this.poster = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[0].poster_path;
    this.releaseDate = trendingInfo.results[0].release_date
    console.log(this.title);

  }
}

</script>