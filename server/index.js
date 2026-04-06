// // CLI : npm install express body - parser --save
// const express = require("express ");
// const app = express();
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server listening on ${PORT}`);
// });
// // middlewares
// const bodyParser = require("body - parser ");
// app.use(bodyParser.json({ limit: "10 mb " }));
// app.use(bodyParser.urlencoded({ extended: true, limit: "10 mb " }));
// // apis
// app.get("/ hello ", (req, res) => {
//   res.json({ message: "Hello from server !" });
// });

const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;
const path = require('path');
const cors = require('cors');

// Middlewares
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use((req, res, next) => {
  if (!req.body) req.body = {};
  next();
});

// APIs
app.get("/hello", (req, res) => {
  res.json({ message: "Hello from server!" });
});
// apis
app.use("/api/admin", require("./api/admin.js"));
app.use("/api/customer", require("./api/customer.js"));
// Start server
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});

app.use('/admin', express.static(path.resolve(__dirname, '../client-admin/build')));
app.get('admin/*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '../client-admin/build', 'index.html'))
});
app.use('/', express.static(path.resolve(__dirname, '../client-customer/build')));
app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '../client-customer/build', 'index.html'));
});
