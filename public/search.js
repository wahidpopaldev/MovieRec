$(document).ready( function () {

    fetch("https://api.themoviedb.org/3/movie/76341?api_key=b9dfda1d995db256a3b3ae948d044866")
    .then(res => res.json())
    .then(function (data) {
        console.log(data)




    })//end of fetch

});//end of document ready
