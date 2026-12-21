# Jotno

A single-page site built with MongoDB, Express, React and Node.
In production, one Express server serves both the site and the API.

## Run it on your computer

You need Node 22.12 or newer and a MongoDB database (step 1 below covers a hosted one).

1. Install everything: `npm run install:all`
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
3. Start it: `npm run dev`, then open http://localhost:5173

The API runs on port 5001. To change it, set `PORT` in `server/.env` and use the
same port in `client/vite.config.js`.

Run the tests with `npm test`.

## Edit the content

| What | Where |
|---|---|
| People, roles and photos | `client/src/data/people.js` |
| Services and steps | `client/src/data/about.js` |
| About text | `client/src/components/About.jsx` |
| Colors | top of `client/src/styles.css` |
| Logo file for other uses | `client/public/jotno-logo.svg` |

## See registrations

Open your database in MongoDB Atlas or MongoDB Compass and look in the
`registrations` collection. The site has no public page that shows them.

## Use a Google Form instead

1. Create the form in Google Forms and copy its long `docs.google.com` link.
2. Copy `client/.env.example` to `client/.env` and set `VITE_GOOGLE_FORM_URL`.
   When deploying, set it as an environment variable on the host instead.
3. Rebuild. The form replaces the built-in one, and answers go to Google, not MongoDB.

## Deploy

Example with MongoDB Atlas and Render:

1. In MongoDB Atlas, create a cluster and a database user. Copy the connection
   string and add `/jotno` before the `?`.
2. In Atlas network access, allow your host's outbound IP addresses.
3. Push this folder to a GitHub repository.
4. In Render, create a Blueprint from the repository. It reads `render.yaml`.
5. Paste the connection string when it asks for `MONGODB_URI`.
6. Open `/api/health` on the new address. `{"ok":true}` means the database is connected.

### Or deploy on Vercel

`vercel.json` holds the build settings, and `api/index.js` runs the Express API.

1. Import the GitHub repository in Vercel. Keep the root directory as it is.
2. Add an environment variable named `MONGODB_URI` with your Atlas connection string.
3. In Atlas network access, allow `0.0.0.0/0`, because Vercel's addresses change.
   Use a long random database password and a database user limited to this database.
4. Deploy, then open `/api/health`. `{"ok":true}` means the database is connected.

## Before you launch

- Replace the placeholders in `people.js`.
- Check that every service listed on the site is one you offer.
- Add a privacy policy. The form collects names, phone numbers and emails.
