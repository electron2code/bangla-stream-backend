import dotenv from "dotenv";
dotenv.config();
import app from "./app.ts";
import type { Server } from "node:http";
import { disconnectDB } from "./config/db.ts";

let server: Server;

const PORT = Number(process.env.PORT) || 5000;

(function StartDevServer() {
    server = app.listen(PORT, () => {
        console.log("Server is running on port:", PORT);
    })
})();

// handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection", err);
    server.close(async () => {
        await disconnectDB();
        process.exit();
    })
});


// handle uncaught exceptions
process.on("uncaughtException", async (err) => {
    console.error("Unhandled Rejection", err);
    // disconnect the db
    await disconnectDB();
    process.exit(1);
});

// Gresful shutdown
process.on("SIGTERM", async (err) => {
    console.error("Unhandled Rejection", err);
    // disconnect the db
    await disconnectDB();
    process.exit(1);
});