<template>
    <section id="PopularPage">
      <section class = "hero is-dark">
      </section>
    </section>
    <p>Here are some Popular titles Trending right now!</p>
    <p><strong>Name: </strong>{{ title }}</p>

     
  </template>

  <script>
export default {
  name: "PopularPage",
  data(){
    return{
    title: "",
    }
  },
  async mounted(){
    const res = await fetch("https://api.themoviedb.org/3/trending/all/day?api_key=b9dfda1d995db256a3b3ae948d044866")
    const trendingInfo = await res.json();
    console.log("Below is trending info");
    console.log(trendingInfo.results[0]);
    // for (int i =0; i<10; i++){
    this.title = trendingInfo.results[0].title;
    console.log(this.title);  
  }
}

</script>