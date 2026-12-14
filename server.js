const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));


// Hotel Booking
app.post('/book-hotel', (req, res) => {
    const { name, email, hotel_name, checkin_date } = req.body;

    db.query(
        "INSERT INTO hotel_bookings (name, email, hotel_name, checkin_date) VALUES (?, ?, ?, ?)",
        [name, email, hotel_name, checkin_date],
        (err) => {
            if (err) return res.send("Error");
            res.send("Hotel Booked Successfully");
        }
    );
});


// Vehicle Booking
app.post('/book-vehicle', (req, res) => {
    const { name, vehicle_type, booking_date } = req.body;

    db.query(
        "INSERT INTO vehicle_bookings (name, vehicle_type, booking_date) VALUES (?, ?, ?)",
        [name, vehicle_type, booking_date],
        (err) => {
            if (err) return res.send("Error");
            res.send("Vehicle Booked Successfully");
        }
    );
});


// Translation API (LibreTranslate example)
app.post('/translate', async (req, res) => {
    const { text, target } = req.body;

    try {
        const response = await axios.post(
            "https://libretranslate.de/translate",
            {
                q: text,
                source: "en",
                target: target,
                format: "text"
            }
        );
        res.json(response.data);
    } catch (error) {
        res.send("Translation Error");
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
