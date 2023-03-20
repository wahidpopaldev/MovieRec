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

function createFeaturedMovies(index){
    for(let rec = 1; rec < 6 ; rec++){
        let movieID = 1;

        //movie info
        $("#rec"+rec+"info").append("<h1 id=\"title\">"+dJSON[movieID].title+"</h1>");
        $("#rec"+rec+"info").append("<p id=\"info\">"+dJSON[movieID].released+"&emsp;|&emsp;"+dJSON[movieID].rating+"&emsp;|&emsp;"+dJSON[movieID].runtime+"&emsp;|&emsp;"+dJSON[movieID].company+"</p>");
        $("#rec"+rec+"info").append("<p><strong>Genre:</strong> "+dJSON[movieID].genre+"</P>");
        $("#rec"+rec+"info").append("<br>");
        $("#rec"+rec+"info").append("<p>"+dJSON[movieID].description+"</p>");
        $("#rec"+rec+"info").append("<br>");
        $("#rec"+rec+"info").append("<p><strong>Director:</strong> "+dJSON[movieID].director+"</p>");
        $("#rec"+rec+"info").append("<p><strong>Writer:</strong> "+dJSON[movieID].writer+"</p>");
        $("#rec"+rec+"info").append("<p><strong>Staring:</strong> "+dJSON[movieID].star+"</p>");
        $("#rec"+rec+"info").append("<br>");
        $("#rec"+rec+"info").append("<p id=\"score\"><strong>Score: "+dJSON[movieID].score+" / 10</strong>&emsp;<img src=\"images/star.PNG\" width=\"30\"></p>");

        //poster
        $("#rec"+rec+"poster").append("<img id=\"poster\" src=\""+dJSON[movieID].poster+"\">");

        //picture gallery
        for(let i = 0; i < 4; i ++){
            $("#rec"+rec+"photos").append("<img id=\"photo\" src=\""+dJSON[movieID].images[i]+"\">");
            if(i == 1){
                $("#rec"+rec+"photos").append("<br>")
            }
        }
    }
}

loadMovieDataCSV();
loadMovieDataJSON();

window.onload = function(){
    createFeaturedMovies(1);
}