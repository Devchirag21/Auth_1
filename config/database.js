const mongoose = require('mongoose');
require('dotenv').config();

exports.connect = () => {
    console.log("Mongo URI:", process.env.MONGO_URI); // 👈 debug line

    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("DB connected successfully");
    })
    .catch((err) => {
        console.log("DB CONNECTION ISSUES");
        console.error(err);
        process.exit(1);
    });
}