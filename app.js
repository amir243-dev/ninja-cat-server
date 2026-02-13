const express = require("express");
const axios = require("axios");
const cors = require("cors");

require("dotenv").config();

const app = express();
app.use(cors());

// =====================================GET/ME==============================
app.get("/me", async (req, res) => {
  try {
    // Get a fact from the link
    const catResponse = await axios.get("https://catfact.ninja/fact");

    const facto = catResponse.data.fact;

    // Put the response in an object
    const response = {
      status: "success",
      user: {
        name: process.env.NAME,
        email: process.env.EMAIL,
        stack: process.env.STACK,
      },
      timeStamp: new Date().toISOString(),
      facto,
    };
    res.status(200).json(response);
  } catch (err) {
    console.error("Error fetching cat fact", err.message);

    res.status(500).json({
      status: "Error",
      message: "Unable to fetch cat fact",
      timeStamp: new Date().toISOString(),
    });
  }
});

// =================================================================================

// ===================== START SERVER =====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// MY LESSONS SO FAR.
/*
1. GLAD TO BE BACK TO BACKEND STUFF, LETS JUST CONTINUE BUILDING
2. SYNTAX MATTERS, HOW EACH ONES COMES AFTER THE OTHER REALLY MATTERS A LOT. express comes first, mongoose comes next, axios comes next, cors comes next, dotenv comes next, and then the port as well comes next. How things are arranged could spell the doom or the success of your code.
3. when assuming an object from a foriegn server, its safe and standard to  give the object a "data" name, before calling out whats needed.
4. build, as you build we remember a lot of things and tutorials feel more intuitive.
5. notes also matters.
*/
