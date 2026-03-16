const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  const rawUri = process.env.MONGODB_URI;
  const hasPlaceholder = rawUri && rawUri.includes('<');

  const mongoUri =
    rawUri && !hasPlaceholder
      ? rawUri
      : 'mongodb://127.0.0.1:27017/lucky-fashion-wear';

  if (!rawUri) {
    console.warn(
      'WARNING: MONGODB_URI is not set. Falling back to local MongoDB at mongodb://127.0.0.1:27017/lucky-fashion-wear'
    );
    console.warn('Create a .env and set MONGODB_URI to your MongoDB Atlas URI to connect remotely.');
  } else if (hasPlaceholder) {
    console.warn(
      'WARNING: MONGODB_URI contains placeholder values. Falling back to local MongoDB at mongodb://127.0.0.1:27017/lucky-fashion-wear'
    );
    console.warn('Update your .env with a full MongoDB Atlas connection string (no <placeholders>).');
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn('Failed to connect to MongoDB at', mongoUri);
    console.warn('Falling back to an in-memory MongoDB instance (mongodb-memory-server).');

    try {
      const mongod = await MongoMemoryServer.create();
      const inMemoryUri = mongod.getUri();
      const conn = await mongoose.connect(inMemoryUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });

      console.log('MongoDB connected (in-memory).');
      return;
    } catch (memError) {
      console.error('Failed to start in-memory MongoDB:', memError.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
