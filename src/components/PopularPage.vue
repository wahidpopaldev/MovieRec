<template>
    <section id="PopularPage">
      <section class = "hero is-dark">
      </section>
    </section>
    <section class="hero is-medium is-link">
    <div class="hero-body">
      <h1 class ="title">Here are some Popular titles Trending right now!</h1>

    <div class="column is-3">
                  <img  v-on:dblclick="moreInfo(movieID)" v-bind:src="poster" >
              </div>
    <p><strong>Title: </strong>{{ title }}</p>
    <p><strong>Overview: </strong>{{ overview }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate }}</p>
    <p><strong>Score: </strong>{{ vote}}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-on:dblclick="moreInfo(movieID1)" v-bind:src="poster1">
              </div>
    <p><strong>Title: </strong>{{ title1 }}</p>
    <p><strong>Overview: </strong>{{ overview1 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate1 }}</p>
    <p><strong>Score: </strong>{{ vote1}}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-on:dblclick="moreInfo(movieID2)" v-bind:src="poster2">
              </div>
    <p><strong>Title: </strong>{{ title2 }}</p>
    <p><strong>Overview: </strong>{{ overview2 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate2 }}</p>
    <p><strong>Score: </strong>{{ vote2}}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-on:dblclick="moreInfo(movieID3)" v-bind:src="poster3">
              </div>
    <p><strong>Title: </strong>{{ title3 }}</p>
    <p><strong>Overview: </strong>{{ overview3 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate3 }}</p>
    <p><strong>Score: </strong>{{ vote3}}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-on:dblclick="moreInfo(movieID4)" v-bind:src="poster4">
              </div>
    <p><strong>Title: </strong>{{ title4 }}</p>
    <p><strong>Overview: </strong>{{ overview4 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate4 }}</p>
    <p><strong>Score: </strong>{{ vote4}}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-on:dblclick="moreInfo(movieID5)" v-bind:src="poster5">
              </div>
    <p><strong>Title: </strong>{{ title5 }}</p>
    <p><strong>Overview: </strong>{{ overview5 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate5 }}</p>
    <p><strong>Score: </strong>{{ vote5}}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-on:dblclick="moreInfo(movieID6)" v-bind:src="poster6">
              </div>
    <p><strong>Title: </strong>{{ title6 }}</p>
    <p><strong>Overview: </strong>{{ overview6 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate6 }}</p>
    <p><strong>Score: </strong>{{ vote6 }}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img v-on:dblclick="moreInfo(movieID7)" v-bind:src="poster7">
              </div>
    <p><strong>Title: </strong>{{ title7 }}</p>
    <p><strong>Overview: </strong>{{ overview7 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate7 }}</p>
    <p><strong>Score: </strong>{{ vote7 }}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img  v-on:dblclick="moreInfo(movieID8)" v-bind:src="poster8">
              </div>
    <p><strong>Title: </strong>{{ title8 }}</p>
    <p><strong>Overview: </strong>{{ overview8 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate8 }}</p>
    <p><strong>Score: </strong>{{ vote8 }}</p>

    </div>
  </section>
  <section class="hero is-medium is-link">
    <div class="hero-body">
    <div class="column is-3">
                  <img  v-on:dblclick="moreInfo(movieID9)" v-bind:src="poster9">
              </div>
    <p><strong>Title: </strong>{{ title9 }}</p>
    <p><strong>Overview: </strong>{{ overview9 }}</p>
    <p><strong>Release Date: </strong>{{ releaseDate9 }}</p>
    <p><strong>Score: </strong>{{ vote9 }}</p>

    </div>
  </section>
  <button class="button is-danger" v-on:click="showSearchResults()" >Search</button>
  <div id = "showSearch">
<p>hello there</p>
  </div>




     
  </template>

  <script>
export default {
  name: "PopularPage",
  data(){
    return{
      //position1
    title: "",
    overview: "",
    poster: "",
    releaseDate: "",
    vote: "",
    movieID:"",
    //position2
    title1:"",
    overview1:"",
    poster1: "",
    releaseDate1: "",
    vote1: "",
    movieID1:"",
    //position3
    title2:"",
    overview2:"",
    poster2: "",
    releaseDate2: "",
    vote2: "",
    movieID2: "",
    //position4
    title3:"",
    overview3:"",
    poster3: "",
    releaseDate3: "",
    vote3: "",
    movieID3: "",
    //position5
    title4:"",
    overview4:"",
    poster4: "",
    releaseDate4: "",
    vote4: "",
    movieID4: "",
    //position6
    title5:"",
    overview5:"",
    poster5: "",
    releaseDate5: "",
    vote5: "",
    movieID5: "",
    //position7
    title6:"",
    overview6:"",
    poster6: "",
    releaseDate6: "",
    vote6: "",
    movieID6: "",
    //position8
    title7:"",
    overview7:"",
    poster7: "",
    releaseDate7: "",
    vote7: "",
    movieID7: "",
    //position9
    title8:"",
    overview8:"",
    poster8: "",
    releaseDate8: "",
    vote8: "",
    movieID8: "",
    //position10
    title9:"",
    overview9:"",
    poster9: "",
    releaseDate9: "",
    vote9: "",
    movieID9: "",


    }
  },
  async mounted(){
    //Has 19 values in fetch
    const res = await fetch("https://api.themoviedb.org/3/trending/all/day?api_key=b9dfda1d995db256a3b3ae948d044866")
    const trendingInfo = await res.json();
    console.log("Below is trending info");
    console.log(trendingInfo.results[0]);
    // for (int i =0; i<10; i++){
    this.title = trendingInfo.results[0].title;
    this.overview = trendingInfo.results[0].overview;
    this.poster = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[0].poster_path;
    this.releaseDate = trendingInfo.results[0].release_date
    this.vote = trendingInfo.results[0].vote_average
    this.movieID = trendingInfo.results[0].id
    console.log(this.title);

    //trending 2
    this.title1 = trendingInfo.results[1].title;
    this.overview1 = trendingInfo.results[1].overview;
    this.poster1 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[1].poster_path;
    this.releaseDate1 = trendingInfo.results[1].release_date
    this.vote1 = trendingInfo.results[1].vote_average
    this.movieID1 = trendingInfo.results[1].id



    //trending3 
    this.title2 = trendingInfo.results[2].title;
    this.overview2 = trendingInfo.results[2].overview;
    this.poster2 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[2].poster_path;
    this.releaseDate2 = trendingInfo.results[2].release_date
    this.vote2 = trendingInfo.results[2].vote_average
    this.movieID2 = trendingInfo.results[2].id


     //trending4 
    this.title3 = trendingInfo.results[3].title;
    this.overview3 = trendingInfo.results[3].overview;
    this.poster3 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[3].poster_path;
    this.releaseDate3 = trendingInfo.results[3].release_date
    this.vote3 = trendingInfo.results[3].vote_average
    this.movieID3 = trendingInfo.results[3].id


    //trending5
    this.title4 = trendingInfo.results[4].title;
    this.overview4 = trendingInfo.results[4].overview;
    this.poster4 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[4].poster_path;
    this.releaseDate4 = trendingInfo.results[4].release_date
    this.vote4 = trendingInfo.results[4].vote_average
    this.movieID4 = trendingInfo.results[4].id


    //trending6
    this.title5 = trendingInfo.results[5].title;
    this.overview5 = trendingInfo.results[5].overview;
    this.poster5 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[5].poster_path;
    this.releaseDate5 = trendingInfo.results[5].release_date
    this.vote5 = trendingInfo.results[5].vote_average
    this.movieID5 = trendingInfo.results[5].id


    //trending7
    this.title6 = trendingInfo.results[6].title;
    this.overview6 = trendingInfo.results[6].overview;
    this.poster6 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[6].poster_path;
    this.releaseDate6 = trendingInfo.results[6].release_date
    this.vote6 = trendingInfo.results[6].vote_average
    this.movieID6 = trendingInfo.results[6].id


    //trending8
    this.title7 = trendingInfo.results[7].title;
    this.overview7 = trendingInfo.results[7].overview;
    this.poster7 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[7].poster_path;
    this.releaseDate7 = trendingInfo.results[7].release_date
    this.vote7 = trendingInfo.results[7].vote_average
    this.movieID7 = trendingInfo.results[7].id


    //trending9
    this.title8 = trendingInfo.results[8].title;
    this.overview8 = trendingInfo.results[8].overview;
    this.poster8 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[8].poster_path;
    this.releaseDate8 = trendingInfo.results[8].release_date
    this.vote8 = trendingInfo.results[8].vote_average
    this.movieID8 = trendingInfo.results[8].id


    //trending10
    this.title9 = trendingInfo.results[9].title;
    this.overview9 = trendingInfo.results[9].overview;
    this.poster9 = "https://image.tmdb.org/t/p/original/" + trendingInfo.results[9].poster_path;
    this.releaseDate9 = trendingInfo.results[9].release_date
    this.vote9 = trendingInfo.results[9].vote_average
    this.movieID9 = trendingInfo.results[9].id




    











  },
  methods:{
   showSearchResults() {
        var searched = document.getElementById("showSearch");
        if (searched.style.display === "none") {
          searched.style.display = "block";
        } else {
          searched.style.display = "none";
        }
       
      },
      moreInfo(movieID){
                console.log(movieID)
                this.$emit("selected", movieID);
            }
    }
  
}

</script>