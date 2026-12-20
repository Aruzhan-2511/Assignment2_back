const express = require("express");
const app = express();

const profileRoutes = require("./routes/profileRoutes");

app.use(express.json());
app.use("/api/profiles", profileRoutes);


app.use((req,res,next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

app.use((err,req,res,next) => {
    const status = err.status || 500;
    res.status(status).json({
        message: status === 500
            ? "Internal Server Error" 
            : err.message
    });
});
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});