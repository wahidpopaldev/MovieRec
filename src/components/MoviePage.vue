<template>
  <section id="MovieInfo">
    <section class = "hero is-dark">
      <div id="MoviePage" :style='{backgroundImage: `url(${background})`}' >
          <h1 class=" is-1 white has-text-white" id="movieTitle">{{ title }}</h1>
          <h2 class = "is-4 has-text-white	" id="movieTagline">{{ subline }}</h2>
          <div class="columns">
              <div class="column is-3">
                  <img id="movieposter" v-bind:src="poster">
              </div>
              <div class="column has-text-white" id="info">
                  <p><strong>Release Date: </strong>{{ date }}</p>
                  <p><strong>Primary Language: </strong>{{ language }}</p>
                  <p><strong>Status: </strong>{{ status }}</p>
                  <p><strong>Production Company: </strong>{{ company }}</p>
                  <p><strong>Budget: </strong>${{ budget }} USD</p>
                  <p><strong>Revenue: </strong>${{ revenue }} USD</p>
                  <p><strong>Genres: </strong>{{ genre }}</p>
                  <br><br>
                  <p>{{ description }}</p>
              </div>
          </div>
      </div>
    </section>

    <section class = "hero" id="CastandCrew">
      <div class="columns">

        <div class="column is-3">
          <h1 class="title is-1"> Cast</h1>
          <div v-for="(cast, index) in castList" v-bind:key="index">
            <div class="columns">

              <div class="column is-4 devider">
                <img id="actorpicture" v-bind:src="cast.picture">
              </div>

              <div class="column is-half">
                <p><strong>Name: </strong> {{ cast.name }}</p>
                <p><strong>Playing: </strong> {{ cast.character }}</p>
              </div>

            <br><br>
            </div>
          </div>
        </div>     

        <div class="column is-3 devider">
          <h1 class="title is-1"> Crew</h1>
          <div v-for="(crew, index) in crewList" v-bind:key="index">
            <div class="columns">

              <div class="column is-4">
                  <img id="actorpicture" v-bind:src="crew.picture">
              </div>

              <div class="column is-half">
                <p><strong>Name: </strong> {{ crew.name }}</p>
                <p><strong>Job: </strong> {{ crew.job }}</p>
              </div>
              
            <br><br>
            </div>
          </div>
        </div>

        <div class="column devider">
          <h1 class="title is-1"> Reccomendations</h1>
          <div v-for="(reccomendation, index) in reccomandationList" v-bind:key="index">
            <div class="columns">

              <div class="column is-4">
                <img v-bind:src="reccomendation.poster" v-on:dblclick="changeMoviePage(reccomendation.id)">
              </div>

              <div class="column is-half">
                <p><strong>Name: </strong> {{ reccomendation.name }}</p>
                <p><strong>Playing: </strong> {{ reccomendation.description }}</p>
              </div>
              
            <br><br>
            </div>
          </div>
        </div>

      </div>
    </section>
  </section>
</template>

<script>

  export default {
    
    name: 'MoviePage',
    props: {
      id: String
    },
    data() {
      return {
        movieID: this.id,
        title: "", 
        subline: "", 
        background: "", 
        poster: "", 
        date: "", 
        revenue : "", 
        status : "", 
        runtime: "", 
        description : "",
        score : "",
        budget: "", 
        homepage: "",
        company : "", 
        genre : "", 
        language: "", 
        castList: [],
        crewList: [],
        reccomandationList: []
      }
    }, 
    async mounted(){
      //Get Overall Data from the API
      const res = await fetch("https://api.themoviedb.org/3/movie/"+this.movieID+"?api_key=b9dfda1d995db256a3b3ae948d044866");
      const movieInfo = await res.json();
      this.title = movieInfo.title;
      this.subline = movieInfo.tagline,
      this.background = "https://image.tmdb.org/t/p/original/"+movieInfo.backdrop_path;
      this.poster = "https://image.tmdb.org/t/p/original/"+movieInfo.poster_path;
      this.date = movieInfo.release_date;
      this.revenue = movieInfo.revenue;
      this.status = movieInfo.status;
      this.runtime = movieInfo.runtime;
      this.description = movieInfo.overview;
      this.score = movieInfo.vote_average;
      this.budget = movieInfo.budget;
      this.homepage = movieInfo.homepage;
      this.company = movieInfo.production_companies[0].name;
      this.language = movieInfo.original_language.toUpperCase();
      for(let i = 0; i < movieInfo.genres.length; i++){
          if(i != movieInfo.genres.length-1){
              this.genre += movieInfo.genres[i].name +", ";
          }
          else{
              this.genre += movieInfo.genres[i].name;
          }
      }

      const res2 = await fetch("https://api.themoviedb.org/3/movie/"+this.movieID+"/credits?api_key=b9dfda1d995db256a3b3ae948d044866");
      const castCrew = await res2.json();

      for(let i = 0; i < 10; i++){
        this.castList.push({name: castCrew.cast[i].name, character: castCrew.cast[i].character, picture: "https://image.tmdb.org/t/p/original/"+castCrew.cast[i].profile_path});
      }

      let previousName = "";
      let index = 0;
      while(this.crewList.length != 10){
        if(previousName === castCrew.crew[index].name){
          this.crewList[this.crewList.length-1].job += ", "+castCrew.crew[index].job;
        }
        else{
          if(castCrew.crew[index].profile_path == null){
            this.crewList.push({name: castCrew.crew[index].name, job: castCrew.crew[index].job, picture: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"});
          }
          else{
            this.crewList.push({name: castCrew.crew[index].name, job: castCrew.crew[index].job, picture: "https://image.tmdb.org/t/p/original/"+ castCrew.crew[index].profile_path});
          }
        }
        previousName = castCrew.crew[index].name;
        index++;
      }

      const res3 = await fetch("https://api.themoviedb.org/3/movie/"+this.movieID+"/recommendations?api_key=b9dfda1d995db256a3b3ae948d044866&page=1");
      const reccomendations = await res3.json();
      for(let i = 0; i < 4; i++){
        this.reccomandationList.push({name: reccomendations.results[i].original_title, score: reccomendations.results[0].vote_average, poster: "https://image.tmdb.org/t/p/original/"+reccomendations.results[i].poster_path, backdrop: "https://image.tmdb.org/t/p/original/"+reccomendations.results[i].backdrop_path, description : reccomendations.results[i].overview, id: reccomendations.results[i].id});
      }

    },
    methods:{
      async changeMoviePage(id){
      this.movieID = id;

      //Get Overall Data from the API
      const res = await fetch("https://api.themoviedb.org/3/movie/"+this.movieID+"?api_key=b9dfda1d995db256a3b3ae948d044866");
      const movieInfo = await res.json();
      this.title = movieInfo.title;
      this.subline = movieInfo.tagline,
      this.background = "https://image.tmdb.org/t/p/original/"+movieInfo.backdrop_path;
      this.poster = "https://image.tmdb.org/t/p/original/"+movieInfo.poster_path;
      this.date = movieInfo.release_date;
      this.revenue = movieInfo.revenue;
      this.status = movieInfo.status;
      this.runtime = movieInfo.runtime;
      this.description = movieInfo.overview;
      this.score = movieInfo.vote_average;
      this.budget = movieInfo.budget;
      this.homepage = movieInfo.homepage;
      this.company = movieInfo.production_companies[0].name;
      this.language = movieInfo.original_language.toUpperCase();
      for(let i = 0; i < movieInfo.genres.length; i++){
          if(i != movieInfo.genres.length-1){
              this.genre += movieInfo.genres[i].name +", ";
          }
          else{
              this.genre += movieInfo.genres[i].name;
          }
      }

      const res2 = await fetch("https://api.themoviedb.org/3/movie/"+this.movieID+"/credits?api_key=b9dfda1d995db256a3b3ae948d044866");
      const castCrew = await res2.json();
      this.castList = [];
      this.crewList = [];

      for(let i = 0; i < 10; i++){
        this.castList.push({name: castCrew.cast[i].name, character: castCrew.cast[i].character, picture: "https://image.tmdb.org/t/p/original/"+castCrew.cast[i].profile_path});
      }
      
      let previousName = "";
      let index = 0;
      while(this.crewList.length != 10){
        if(previousName === castCrew.crew[index].name){
          this.crewList[this.crewList.length-1].job += ", "+castCrew.crew[index].job;
        }
        else{
          if(castCrew.crew[index].profile_path == null){
            this.crewList.push({name: castCrew.crew[index].name, job: castCrew.crew[index].job, picture: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"});
          }
          else{
            this.crewList.push({name: castCrew.crew[index].name, job: castCrew.crew[index].job, picture: "https://image.tmdb.org/t/p/original/"+ castCrew.crew[index].profile_path});
          }
        }
        previousName = castCrew.crew[index].name;
        index++;
      }

      const res3 = await fetch("https://api.themoviedb.org/3/movie/"+this.movieID+"/recommendations?api_key=b9dfda1d995db256a3b3ae948d044866&page=1");
      const reccomendations = await res3.json();
      this.reccomandationList = [];

      for(let i = 0; i < 4; i++){
        this.reccomandationList.push({name: reccomendations.results[i].original_title, score: reccomendations.results[0].vote_average, poster: "https://image.tmdb.org/t/p/original/"+reccomendations.results[i].poster_path, backdrop: "https://image.tmdb.org/t/p/original/"+reccomendations.results[i].backdrop_path, description : reccomendations.results[i].overview, id: reccomendations.results[i].id});
      }
      }
    }
  }
</script>

<style >

#movieTitle, #movieTagline, #movieposter{
  margin-left: 100px;
}

#movieTitle{
  padding-top: 30px;
  font-size: 55px;
  font-weight: 500;
}

#movieTagline{
  font-size: 20px;
  font-style: italic;
  padding-bottom: 10px;
}

#movieposter{
  text-align: center;
  display: block;
  width: 300px;
  height: 500px;
  margin-right: auto;
  padding-bottom: 30px;
}

#info >*{
  margin-right: 20px;
  color: white;
  font-size: 20px;
  margin-left: 50px;
}

#CastandCrew{
  padding-left: 150px;
  padding-top: 20px;
}

#actorpicture{
  height: 124px;
  width: 100px;
}

#MoviePage >*{
  text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
}

</style>
