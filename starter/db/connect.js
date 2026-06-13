// 1. Force Node to use Google's DNS servers to bypass local network blocks
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

// 2. Modified connection string adding standard retry parameters


const connectDB = (url) => {
    return mongoose.connect(url)
}

module.exports = connectDB