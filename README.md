# Hamza's IWH-I Practicum — Video Game Characters

A Node.js + Express application built for the **Integrating With HubSpot I: Foundations** practicum. It demonstrates creating, reading, and displaying HubSpot CRM custom object records through the HubSpot API.

---

## Custom Object: Video Game Characters

**HubSpot Custom Object List View:**
> 🔗 [View Video Game Characters in HubSpot](https://app.hubspot.com/contacts/<YOUR-TEST-ACCOUNT-ID>/objects/<YOUR-CUSTOM-OBJECT-ID>/views/all/list)

*(Replace `<YOUR-TEST-ACCOUNT-ID>` and `<YOUR-CUSTOM-OBJECT-ID>` with your actual IDs after creating the custom object in HubSpot.)*

**Custom Properties:**
| Property Name    | Type   | Description                          |
|-----------------|--------|--------------------------------------|
| `name`           | String | The character's name (required)      |
| `game`           | String | The game the character appears in    |
| `special_ability`| String | The character's signature ability    |

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Templating:** Pug
- **HTTP Client:** Axios
- **Config:** dotenv

---

## Setup & Running Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the root of the project (it's already gitignored):

```
PRIVATE_APP_ACCESS=your_hubspot_private_app_token_here
CUSTOM_OBJECT_TYPE=your_custom_object_internal_name
```

> ⚠️ **Never commit your `.env` file or your access token to GitHub.**

### 3. Run the app

```bash
node index.js
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Routes

| Method | Route          | Description                                      |
|--------|---------------|--------------------------------------------------|
| GET    | `/`           | Homepage — displays all Video Game Characters in a table |
| GET    | `/update-cobj`| Form to add a new Video Game Character record    |
| POST   | `/update-cobj`| Creates the record in HubSpot, then redirects to `/` |

---

## Project Structure

```
.
├── public/
│   └── css/
│       └── style.css
├── views/
│   ├── contacts.pug      (reference only)
│   ├── homepage.pug      (table of all custom object records)
│   └── updates.pug       (form to create a new record)
├── .env                  (not committed — add your token here)
├── .gitignore
├── index.js
├── package.json
└── README.md
```
