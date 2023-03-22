let reccomended = [
    {"id": 8844, "pictures": [1,2, 5, 6]},
    {"id": 4233, "pictures": [3,23, 18, 22]},
    {"id": 603692, "pictures": [3,11, 5, 10]},
    {"id": 299536, "pictures": [39, 44, 6, 43]},
    {"id": 585, "pictures": [4,12, 6, 18]},
    {"id": 4935, "pictures": [4, 5, 6, 11]},
    {"id": 694, "pictures": [4,11, 12, 13]},
    {"id": 19995, "pictures": [4, 5, 6, 10]}, 
    {"id": 1891, "pictures": [7, 18, 33, 44]},
     {"id": 857, "pictures": [24, 25, 26, 23]}
];

function createFeaturedMovies(movieID, recNumber){
    let recID = "#recommended"+recNumber;
    console.log(movieID);
    const app = Vue.createApp({
        data() {
          return {
            title: "",
            date: "",
            language: "",
            runtime: "",
            company : "",
            genre : "",
            description : "",
            director : "",
            writer : "",
            star : "",
            score : "",
            poster : "",
            image1 : "",
            image2 : "",
            image3 : "",
            image4 : "",
            id : reccomended[movieID].id
          }
        },        
        async mounted() {
            //Get Overall Data from the API
            const res = await fetch("https://api.themoviedb.org/3/movie/"+this.id+"?api_key=b9dfda1d995db256a3b3ae948d044866");
            const movieInfo = await res.json();
            this.title = movieInfo.title;
            this.date = movieInfo.release_date;
            this.language = movieInfo.original_language.toUpperCase();
            this.runtime = movieInfo.runtime;
            this.company = movieInfo.production_companies[0].name;
            for(let i = 0; i < movieInfo.genres.length; i++){
                if(i != movieInfo.genres.length-1){
                    this.genre += movieInfo.genres[i].name +", ";
                }
                else{
                    this.genre += movieInfo.genres[i].name;
                }
            }
            this.description = movieInfo.overview;
            this.score = movieInfo.vote_average;
            this.poster = "https://image.tmdb.org/t/p/original/"+movieInfo.poster_path;

            res2 = await fetch("https://api.themoviedb.org/3/movie/"+this.id+"/credits?api_key=b9dfda1d995db256a3b3ae948d044866");
            castCrew = await res2.json();
            let directors = castCrew.crew.filter(crew => crew.job == "Director");
            let writers = castCrew.crew.filter(crew => crew.job == "Screenplay");
            for(let i = 0; i < directors.length; i++){
                if(i != directors.length-1){
                    this.director += directors[i].name +", ";
                }
                else{
                    this.director += directors[i].name;
                }
            }
            for(let i = 0; i < writers.length; i++){
                if(i != writers.length-1){
                    this.writer += writers[i].name +", ";
                }
                else{
                    this.writer += writers[i].name;
                }
            }
            for(let i = 0; i < 4; i++){
                if(i != 3){
                    this.star += castCrew.cast[i].name +", ";
                }
                else{
                    this.star += castCrew.cast[i].name;
                }
            }
            
            res3 = await fetch("https://api.themoviedb.org/3/movie/"+this.id+"/images?api_key=b9dfda1d995db256a3b3ae948d044866");
            images = await res3.json();
            this.image1 = "https://image.tmdb.org/t/p/original/"+images.backdrops[reccomended[movieID].pictures[0]].file_path;
            this.image2 = "https://image.tmdb.org/t/p/original/"+images.backdrops[reccomended[movieID].pictures[1]].file_path;
            this.image3 = "https://image.tmdb.org/t/p/original/"+images.backdrops[reccomended[movieID].pictures[2]].file_path;
            this.image4 = "https://image.tmdb.org/t/p/original/"+images.backdrops[reccomended[movieID].pictures[3]].file_path;
            
        }
      }).mount(recID)
}

function generateFeaturePage(){
    let generatedNumbers = [];

    while(generatedNumbers.length < 5){
        let randNum = Math.floor(Math.random() * (9+1));
        if(generatedNumbers.includes(randNum)){
        }
        else{
            generatedNumbers.push(randNum);
            console.log(randNum);
        }
    }
    for(let i = 1; i < 6; i++){
        createFeaturedMovies(generatedNumbers[i-1], i);
    }
    
}

window.onload = function(){    
    generateFeaturePage();
}