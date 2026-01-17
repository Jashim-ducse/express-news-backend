const express = require("express");
const cors = require("cors");
const limiter = require("./middleware/rateLimit");

const app = express();
app.use(cors());
app.use(express.json());
app.use(limiter);

app.use("/auth", require("./routes/auth.routes"));
app.use("/news", require("./routes/news.routes"));
app.use("/comments", require("./routes/comment.routes"));
console.log("Working");

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
