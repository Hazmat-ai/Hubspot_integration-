const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
// * Load the access token from .env — remember to add your token there and keep .env in .gitignore!
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;

// ---------------------------------------------------------------------------
// The custom object type internal name in HubSpot for "Video Game Characters".
// Update CUSTOM_OBJECT_TYPE with your actual custom object's fully-qualified
// name (e.g. "p12345678_video_game_character") after creating it in HubSpot.
// ---------------------------------------------------------------------------
const CUSTOM_OBJECT_TYPE = process.env.CUSTOM_OBJECT_TYPE || 'video_game_character';

// The three custom properties we care about
const CUSTOM_PROPS = 'name,game,special_ability';

// ---------------------------------------------------------------------------
// ROUTE 1 — Homepage: fetch all Video Game Character records and display them
// ---------------------------------------------------------------------------
app.get('/', async (req, res) => {
    const url = `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json',
    };

    try {
        const resp = await axios.get(url, {
            headers,
            params: {
                limit: 100,
                properties: CUSTOM_PROPS,
            },
        });

        const characters = resp.data.results;
        res.render('homepage', {
            title: 'Video Game Characters | Integrating With HubSpot I Practicum',
            characters,
        });
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).send('Error fetching custom object records from HubSpot.');
    }
});

// ---------------------------------------------------------------------------
// ROUTE 2 — GET form page: render the update / create form
// ---------------------------------------------------------------------------
app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
    });
});

// ---------------------------------------------------------------------------
// ROUTE 3 — POST form submission: create a new Video Game Character record
// ---------------------------------------------------------------------------
app.post('/update-cobj', async (req, res) => {
    const { name, game, special_ability } = req.body;

    const url = `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json',
    };

    const body = {
        properties: {
            name,
            game,
            special_ability,
        },
    };

    try {
        await axios.post(url, body, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).send('Error creating custom object record in HubSpot.');
    }
});

// ---------------------------------------------------------------------------
// Start the server
// ---------------------------------------------------------------------------
app.listen(3000, () => {
    console.log('App is listening on port 3000!');
    console.log('Visit: http://localhost:3000');
});
