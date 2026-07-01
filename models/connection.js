const mongoose = require('mongoose');

const connectionString = 'mongodb://murielle_nouatin:bor8meNe@ac-ae5u33j-shard-00-00.idcvera.mongodb.net:27017,ac-ae5u33j-shard-00-01.idcvera.mongodb.net:27017,ac-ae5u33j-shard-00-02.idcvera.mongodb.net:27017/tickethack?ssl=true&replicaSet=atlas-drdvdp-shard-0&authSource=admin&appName=ClusterLaCapsule'

mongoose.connect(connectionString, { connectTimeoutMS: 2000 })
  .then(() => console.log('Database connected'))
  .catch(error => console.error(error));