<template>
    <section id="Ratings">
      <section class = "hero is-dark">
      </section>
    </section>
    <p>Look up movies to add to your movie List!!</p>
    <div class="field">
            <label class="label">Movie List</label>
            <div class="control">
                <input class="input" type="text" >
            </div>
        </div>
        <div class="field">
            <label class="label">Director</label>
            <div class="control">
                <input class="input" type="text" >
            </div>
        </div>
        <input class="input" ID="biography" type="text" readOnly>
        <button @click="pageMode = 'MoviePage'">
          <div v-if="pageMode == `MoviePage`">
    <MoviePage v-bind:id="id"/>
  </div>

        </button>
  </template>

<script>
import $ from 'jquery';
$(document).ready( function () {
  fetch("https://api.themoviedb.org/3/person/"+287+"?api_key=b9dfda1d995db256a3b3ae948d044866")
  .then(res => res.json())
    .then(function (data) {
    console.log(data)

    let biography1 = $('#biography')
    biography1.attr("value", data.biography);
    console.log(data.biography);
 
      
  })//end of n

});//end of document ready

 export default {
  name: "RatingsPage"

 }
 

</script>

