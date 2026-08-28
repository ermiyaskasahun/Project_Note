const app = require("./app");
const config = require("./config");
const { connectDB, mongoose } = require("./lib/mongoose");

async function start() {
  try {
    await connectDB();
  } catch (err) {
    console.error("Database connection failed:", err.message);
    console.error("Check MONGODB_URI in .env and that MongoDB is running.");
    process.exit(1);
  }

  app.listen(config.port, () => {
    console.log(`Profile Notes API running at http://localhost:${config.port}`);
    console.log(`Health:   GET  http://localhost:${config.port}/health`);
    console.log(`Register: POST http://localhost:${config.port}/api/auth/register`);
    console.log(`Verify:   GET  http://localhost:${config.port}/api/auth/verify-email?token=...`);
    console.log(`Login:    POST http://localhost:${config.port}/api/auth/login`);
    console.log(`Forgot:   POST http://localhost:${config.port}/api/auth/forgot-password`);
    console.log(`Reset:    POST http://localhost:${config.port}/api/auth/reset-password`);
    console.log(`Profile:  GET  http://localhost:${config.port}/api/auth/me  (Bearer token)`);
    console.log(`Notes:    GET  http://localhost:${config.port}/api/notes  (Bearer token)`);
    console.log(`AI:       POST http://localhost:${config.port}/api/notes/:id/summarize  (Bearer token)`);
    console.log(`Avatar:   POST http://localhost:${config.port}/api/users/avatar  (form-data avatar)`);
    console.log(`User:     GET  http://localhost:${config.port}/api/users/me  (Bearer token)`);
  });
}

process.on("SIGINT", async () => {
  await mongoose.disconnect();
  process.exit(0);
});

start();
