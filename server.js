const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
console.log("I am in a Server.js");
app.use(express.static("frontend"));
app.listen(port, function(){
    console.log("Server is running on this port http://localhost:"+port);
});