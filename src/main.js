import { createApp } from 'vue'
import App from './App.vue'

//require('./assets/main.scss');

// This is the main entry point for the Vue app.
// It loads App.vue and mounts the whole project inside public/index.html.
createApp(App).mount('#app')

// const express = require('express');
// const app = express();
// app.set('port', process.env.PORT || 3000);

// //app.listen(app.get('port'), function () {
//    // console.log(`Listening for requests on port ${app.get('port')}.`);
// //});

// app.use(express.static('public'));
// app.use(express.urlencoded({extended: false}));