import express from "express";
import expressProxy from 'express-http-proxy'

const app = express();

app.use('/auth', expressProxy('http://localhost:3001'));

//example
// app.use(
//   "/users",
//   auth,
//   expressProxy("http://localhost:3002")
// );


app.listen(3000, () => {
  console.log('Gateway service is running on port 3000');
})
