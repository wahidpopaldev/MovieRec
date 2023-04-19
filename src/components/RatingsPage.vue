<template>
    <section id="Ratings">
      <section class = "hero is-dark">
     
    <p>Information on the personnel</p>
    <!-- <div class="field">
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
        </div> -->
        <!-- <input class="input" ID="biography" type="text" readOnly> -->
        <div class="column is-3">
                  <img v-bind:src="profile_path">
              </div>
        <p><strong>Name: </strong>{{ name }}</p>
        <p><strong>Biography: </strong>{{ biography }}</p>
        <p><strong>Birthday: </strong>{{ birthday }}</p>
        <p><strong>Birthplace: </strong>{{ place_of_birth }}</p>
<!--        
          <div v-if="pageMode == `MoviePage`">
    <MoviePage v-bind:id="id"/>
  </div> -->

</section>
    </section>
  </template>

<script>
// import $ from 'jquery';
// $(document).ready( function () {
//   fetch("https://api.themoviedb.org/3/person/"+287+"?api_key=b9dfda1d995db256a3b3ae948d044866")
//   .then(res => res.json())
//     .then(function (data) {
//     console.log(data)

//     let biography1 = $('#biography')
//     biography1.attr("value", data.biography);
//     console.log(data.biography);
 
      
//   })//end of n

// });//end of document ready

 export default {
  name: "RatingsPage",
  props: {
      id: String
    },
  data(){
    return{
    personID: this.id,
    biography: "",
    birthday: "",
    name: "",
    place_of_birth: "",
    profile_path: "",
    


    }
  },
  async mounted(){
    console.log(this.personID)
    const res = await fetch("https://api.themoviedb.org/3/person/"+this.personID+"?api_key=b9dfda1d995db256a3b3ae948d044866")
    const personInfo = await res.json();
    this.biography = personInfo.biography;
    this.birthday= personInfo.birthday;
    this.name= personInfo.name;
    this.place_of_birth = personInfo.place_of_birth;
    this.profile_path = "https://image.tmdb.org/t/p/original/" + personInfo.profile_path
    console.log(personInfo)
    console.log(personInfo.birthday)

  
    if (personInfo,name===""){
      this.name = "There is no available information for this field."

    }

    if (personInfo.biography===""){
      this.biography = "There is no available information for this field."
    }
    if (personInfo.birthday===null){
      this.birthday = "There is no available information for this field."
    }

    if (personInfo.profile_path===null){
      console.log("No profile picture")
      this.profile_path = "silhouette.png";
    }
    

  
  
  
  

 }//end async fetch


 
 }
 //  $(document).ready( function () {
  
//   console.log("isworking for rating");
//   console.log(this.id);
//   console.log(this.personID);
//   fetch("https://api.themoviedb.org/3/person/"+this.personID+"?api_key=b9dfda1d995db256a3b3ae948d044866")
//   .then(res => res.json())
//     .then(function (data) {
//     console.log(data)

//     let biography1 = $('#biography')
//     biography1.attr("value", data.biography);
//     console.log(data.biography);
 
      
//   })//end of n

// });//
</script>
<style>
#hero {
  background-color: black;
  height: 1000px;
}
</style>
