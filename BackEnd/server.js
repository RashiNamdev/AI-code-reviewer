const app = require('./src/app');
require('dotenv').config(); // Load environment variables from .env file
const port = 3000;

app.listen(port, () => {   //this is callback function which will run when the server starts listening on the specified port
  console.log(`Server is running on http://localhost:${port}`);
});