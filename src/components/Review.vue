<template>

  <section id="UpcomingMovie">
      <section>
          <div id="underline">
              <strong id="UpcomingTitle">Write A Review</strong>
              <div><strong>Currently Searching: </strong> {{ currentGenreName }}</div>
              <div class="field is-horizontal" id="SelectGenre">
                  <div class="field-label">
                      <label class="label">Reviews:</label>
                  </div>
                  <div class="field-body">
                      <div class="field">
                          <div class="control">
                              <div class="select">
                              <select id="location">
                                  <option v-for="(genre, index) in genreList"  v-bind:key="index">{{ genre.name }}</option>
                              </select>
                              </div>
                          </div>
                          <br>
                          <button id="confirmGenre" v-on:click="buttonSelectGenre()" class="button is-danger">Search</button>
                      </div>
                  </div>
              </div> 
          </div>
      </section>

      <section v-if="showResults" id="MovieInfoUpcoming">

          <div class="columns">

              <div class="column is-half">
                  <div v-for="(movie, index) in foundMovies" v-bind:key="index"  id="UpcomingDivider">
                      <div id="TitleCutOff">
                          <strong class="movieTitle" v-on:dblclick="moreInfo(movie.id)">{{ movie.title }}</strong>
                          <p>{{ movie.releaseDate }} | {{ movie.language }}</p>
                      </div>
                      <div class="columns" id="MovieDisplay">

                          <div class="column is-5" id="testBorder">
                              <img id="upcomingPoster"  v-on:dblclick="moreInfo(movie.id)" v-bind:src="movie.poster">
                          </div>

                          <div class="column is-half">
                              <div><strong>Description: </strong>{{ movie.description }}</div>
                              <div><strong>Genres: </strong> {{ movie.genreList }}</div>
                              <div><strong>Score: </strong>{{ movie.score }}</div>
                              <div><strong>Trend Rating: </strong>{{ movie.popularity }}</div>
                              <div>
                                <h1>{{ movieTitle }} Reviews</h1>
                                <form @submit.prevent="submitReview">
                                  <div>
                                    <label for="reviewer-name">Name:</label>
                                    <input type="text" id="reviewer-name" v-model="reviewerName">
                                  </div>
                                  <div> 
                                    <label for="review-text">Review:</label>
                                    <textarea id="review-text" v-model="reviewText"></textarea>
                                  </div>
                                  <button type="submit">Submit</button>
                                </form>
                                <table>
                                  <thead>
                                    <tr>
                                      <th>Reviewer Name</th>
                                      <th>Review Text</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr v-for="review in reviews" :key="review.id">
                                      <td>{{ review.reviewerName }}</td>
                                      <td>{{ review.reviewText }}</td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                          </div>

                      </div>
                  </div>
              </div>

              <div class="column is-half">
                  <div v-for="(movie, index) in foundMovies2" v-bind:key="index"  id="UpcomingDivider">
                      
                      <div id="TitleCutOff">
                          <strong class="movieTitle"  v-on:dblclick="moreInfo(movie.id)">{{ movie.title }}</strong>
                          <p>{{ movie.releaseDate }} | {{ movie.language }}</p>
                      </div>

                      <div class="columns" id="MovieDisplay">

                          <div class="column is-5">
                              <img id="upcomingPoster"  v-on:dblclick="moreInfo(movie.id)" v-bind:src="movie.poster">
                          </div>

                          <div class="column is-half">
                              <div><strong>Description: </strong>{{ movie.description }}</div>
                              <div><strong>Genres: </strong> {{ movie.genreList }}</div>
                              <div><strong>Score: </strong>{{ movie.score }}</div>
                              <div><strong>Trend Rating: </strong>{{ movie.popularity }}</div>
                              <h1>{{ movieTitle }} Reviews</h1>
                                <form @submit.prevent="submitReview">
                                  <div>
                                    <label for="reviewer-name">Name:</label>
                                    <input type="text" id="reviewer-name" v-model="reviewerName">
                                  </div>
                                  <div> 
                                    <label for="review-text">Review:</label>
                                    <textarea id="review-text" v-model="reviewText"></textarea>
                                  </div>
                                  <button type="submit">Submit</button>
                                </form>
                                <table>
                                  <thead>
                                    <tr>
                                      <th> Name</th>
                                      <th> Text</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr v-for="review in reviews" :key="review.id">
                                      <td>{{ review.reviewerName }}</td>
                                      <td>{{ review.reviewText }}</td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                          </div>

                      </div>
                  </div>
              </div>
      </section>

      <section v-if="showResults">
          <table class="gameboard is-pulled-right">
                  <tr>
                      <td v-on:click="changePage(1)">
                          <strong v-if="page == 1">1</strong>
                          <div v-else>1</div>
                      </td>
                      <td v-on:click="changePage(2)">
                          <strong v-if="page == 2">2</strong>
                          <div v-else>2</div>
                      </td>
                      <td v-on:click="changePage(3)">
                          <strong v-if="page == 3">3</strong>
                          <div v-else>3</div>
                      </td>
                      <td v-on:click="changePage(4)">
                          <strong v-if="page == 4">4</strong>
                          <div v-else>4</div>
                      </td>
                      <td v-on:click="changePage(5)">
                          <strong v-if="page == 5">5</strong>
                          <div v-else>5</div>
                      </td>
                      <td v-on:click="changePage(6)">
                          <strong v-if="page == 6">6</strong>
                          <div v-else>6</div>
                      </td>
                      <td v-on:click="changePage(7)">
                          <strong v-if="page == 7">7</strong>
                          <div v-else>7</div>
                      </td>
                      <td v-on:click="changePage(8)">
                          <strong v-if="page == 8">8</strong>
                          <div v-else>8</div>
                      </td>
                      <td v-on:click="changePage(9)">
                          <strong v-if="page == 9">9</strong>
                          <div v-else>9</div>
                      </td>
                  </tr>
          </table>
      </section>
  </section>

</template>

<script>
  import $ from 'jquery'

  export default {
      name: "reviewPage",
      data(){
          return{
              genreList: [],
              currentGenreName: "None",
              currentGenreID: 0,
              showResults: false,
              foundMovies: [],
              foundMovies2: [],
              page: 1,
              movieTitle: '',
              reviewerName: '',
              reviewText: '',
              reviews: [
                {
                  id: 1,
                  reviewerName: 'John',
                  reviewText: 'This movie is amazing!'
                }
              ]
          }
      },
      async mounted(){
          const res2 = await fetch("https://api.themoviedb.org/3/genre/movie/list?api_key=b9dfda1d995db256a3b3ae948d044866&language=en-US");
          const genreInfo = await res2.json();
          this.genreList = genreInfo.genres;
      },
      methods:{
          changePage(index){
              console.log(index);
              this.page = index;
              this.loadRelatedMovies();
          },
          submitReview() {
      if (!this.reviewerName || !this.reviewText) {
        alert('Please enter both a name and a review.');
        return;
      }
      const newReview = {
        id: this.reviews.length + 1,
        reviewerName: this.reviewerName,
        reviewText: this.reviewText
      };
      this.reviews.push(newReview);
      this.reviewerName = '';
      this.reviewText = '';
    },
          buttonSelectGenre(){
              this.currentGenreName = $("#location").val();
              let genreInfo = this.genreList.filter(genre => (genre.name === this.currentGenreName));
              this.currentGenreID = genreInfo[0].id;
              this.loadRelatedMovies();
              this.showResults = true;
              this.page = 1;
          },
          moreInfo(movieID){
              this.$emit("selected", movieID);
          },
          async loadRelatedMovies(){
              const res = await fetch("https://api.themoviedb.org/3/discover/movie?api_key=b9dfda1d995db256a3b3ae948d044866&with_genres="+this.currentGenreID+"&page="+this.page);
              const searchByGenre = await res.json();
              this.foundMovies = [];
              this.foundMovies2 = [];

              for(let i = 0; i < 10; i++){
                  this.foundMovies.push({id: searchByGenre.results[i].id, title: searchByGenre.results[i].title, language: searchByGenre.results[i].original_language, description: searchByGenre.results[i].overview, genre_id: searchByGenre.results[i].genre_ids, genreList: [], releaseDate: searchByGenre.results[i].release_date, score: searchByGenre.results[i].vote_average, popularity: searchByGenre.results[i].popularity, poster: "https://image.tmdb.org/t/p/original/"+searchByGenre.results[i].poster_path});

                  for(let j = 0; j < this.foundMovies[i].genre_id.length; j++){
                      let genreName = this.genreList.filter(genre => (this.foundMovies[i].genre_id[j] === genre.id));

                      if(j == this.foundMovies[i].genre_id.length-1){
                          this.foundMovies[i].genreList += genreName[0].name;
                      }
                      else{
                          this.foundMovies[i].genreList += genreName[0].name+", ";
                      }
                  }

              }

              for(let i =10; i < 20; i++){
                  this.foundMovies2.push({id: searchByGenre.results[i].id, title: searchByGenre.results[i].title, language: searchByGenre.results[i].original_language, description: searchByGenre.results[i].overview, genre_id: searchByGenre.results[i].genre_ids, genreList: [], releaseDate: searchByGenre.results[i].release_date, score: searchByGenre.results[i].vote_average, popularity: searchByGenre.results[i].popularity, poster: "https://image.tmdb.org/t/p/original/"+searchByGenre.results[i].poster_path});

                  for(let j = 0; j < this.foundMovies2[i-10].genre_id.length; j++){
                      let genreName = this.genreList.filter(genre => (this.foundMovies2[i-10].genre_id[j] === genre.id));

                      if(j == this.foundMovies2[i-10].genre_id.length-1){
                          this.foundMovies2[i-10].genreList += genreName[0].name;
                      }
                      else{
                          this.foundMovies2[i-10].genreList += genreName[0].name+", ";
                      }
                  }

              }
          }
      }
  }
</script>

<style>

  #SelectGenre{
      margin-top: 20px;
      margin-left: -205px;
      margin-bottom: 20px;
  }

  table tr td{
      padding: 10px;
      border: 2px solid black;
  }

  td:hover{
      background-color:#f2f2f2;
  }


</style>
