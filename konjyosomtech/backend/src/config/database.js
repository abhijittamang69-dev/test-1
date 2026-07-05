import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`\u2705 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`\u274C MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};
