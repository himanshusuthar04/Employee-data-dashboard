// Backend fills & Library installations  --- open in terminal open path and install
// 1. npm init -y
// 2. npm i express mongoose body-parser cors
// 3. npm i axios
// 4. To install nodemon globally, allowing you to use it in any project to automatically restart your Node.js application upon file changes, run the following command in your terminal or command prompt:-
// 4. npm install -g nodemon   ----start for terminal nodemon enter file name like --( nodemon server.js )--

const { default: mongoose } = require("mongoose");

const connection = () => {
  try {
    mongoose
      .connect("mongodb://localhost:27017/EmployeeData")
      .then(() => {
        console.log("Database connected");
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    console.log(error);
  }
};

module.exports = connection;
