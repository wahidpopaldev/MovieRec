<template>
  <!--Header Navigation Bar-->
  <header>
      <nav class="navbar is-dark">
          <div class="navbar-brand">
              <a class="navbar-item">
                  <img class="logo" src="images/logo.gif" alt="site logo" width="50" >
              </a>
          </div>

          <div class="navbar-menu is-dark" id="nav-links">
              
              <div class="navbar-start">
                  <a class="navbar-item" href="sudoku.html">Profile Page</a>
                  <a class="navbar-item" href="high_scores.html">Most Popular</a>
              </div>

          </div>
        
      </nav>
  </header>

  <section class="hero is-info">
    <div class="hero-body">
        <p class="title">
        MovieRec.com
        </p>
        <p class="subtitle">
        What movie are you going to watch next?
        </p>
    </div>
  </section>

  <ReccomendedPage v-bind:id="rec1" v-bind:left="true"/>
  <ReccomendedPage v-bind:id="rec2" v-bind:left="false"/>
  <ReccomendedPage v-bind:id="rec3" v-bind:left="true"/>
  <ReccomendedPage v-bind:id="rec4" v-bind:left="false"/>
  <ReccomendedPage v-bind:id="rec5" v-bind:left="true"/>
  <MoviePage id="1892"/>
</template>

<script>
  import ReccomendedPage from './components/ReccomendedPage.vue'
  import MoviePage from './components/MoviePage.vue'

  let generatedNumbers = [];

  while(generatedNumbers.length < 5){
    let randNum = Math.floor(Math.random() * (9+1));
    if(!generatedNumbers.includes(randNum)){
      generatedNumbers.push(randNum);
    }
  }
    
  export default {
    name: 'App',
    components: {
      ReccomendedPage,
      MoviePage
    },
    data(){
      return{
        rec1: generatedNumbers[0],
        rec2: generatedNumbers[1],
        rec3: generatedNumbers[2],
        rec4: generatedNumbers[3],
        rec5: generatedNumbers[4]
      }
    }
  }
</script>

<style>

</style>
