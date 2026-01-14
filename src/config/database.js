const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://tabish_mirza786:jipHnpjweiVmUdPQ@cluster0.axqznzs.mongodb.net/devtinder?appName=Cluster0"
  );
};

module.exports = connectDB;

