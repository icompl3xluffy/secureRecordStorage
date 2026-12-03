import dns from 'node:dns';
dns.setServers(['1.1.1.1', '8.8.8.8']);
import mongoose from 'mongoose';



mongoose.connect(process.env.MONGO_URI);

export default mongoose.connection;
const mongoose = require('mongoose');
 
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
 
module.exports = mongoose.connection;