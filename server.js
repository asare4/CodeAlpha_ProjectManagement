const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.listen(5000, () => {
  console.log("Task 3 Running → http://localhost:5000");
  console.log("Project Management Tool (Trello Clone)");
});