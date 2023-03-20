let movieDataCSV;
let movieNames = [];
let dJSON;

function loadMovieDataJSON(){
    fetch('movies.json')
    .then((resp) => resp.json())
    .then(function (data) {
        dJSON = data;
    })
    .catch(function (error) {
        // error
        console.log(error);
    });

}

function loadMovieDataCSV(){
    fetch('movies.csv')
    .then((resp) => resp.text())
    .then(function (data) { // success
        d = data;
        movieDataCSV = data.split(/\r?\n|\r/);
    })
    .catch(function (error) { // error
        console.log(error);
    });
}

function devideData(index){
    let splitData = movieDataCSV[index].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    return splitData;
}

function createFeaturedMovies(index, recNumber){

    let recID = "#recommended"+recNumber;

    const app = Vue.createApp({
        data() {
          return {
            title: dJSON[index].title,
            date: dJSON[index].released,
            rating: dJSON[index].rating,
            runtime: dJSON[index].runtime,
            company : dJSON[index].company,
            genre : dJSON[index].genre,
            description : dJSON[index].description,
            director : dJSON[index].director,
            writer : dJSON[index].writer,
            star : dJSON[index].star,
            score : dJSON[index].score,
            poster : dJSON[index].poster,
            image1 : dJSON[index].images[0],
            image2 : dJSON[index].images[1],
            image3 : dJSON[index].images[2],
            image4 : dJSON[index].images[3] 
          }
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

loadMovieDataCSV();
loadMovieDataJSON();

window.onload = function(){    
    generateFeaturePage();
}