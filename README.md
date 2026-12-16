# Ship24 tracker
A package tracker website made to track packages using the Ship24 **free** API key.

It displays the status of the package, the carrier, the route and the timeline, with each event's description, date, time and location. Works with desktops, tablets and smartphones.

Link: [https://samvale-tech.github.io/ship24-tracker/](https://samvale-tech.github.io/ship24-tracker/)

## How it works
The app is made with HTML, Tailwind and JavaScript. It's made up of three files:
- `index.html` for the page itself
- `app.js` for the logic
- `fakedata.js` for demo shipments to test the app

You input your API key (or leave blank if you're entering the demo tracking numbers), input the tracking number from a Ship24-supported carrier and click "Track" to receive all the tracking information. The app sends the tracking number to Ship24's tracking API using the key you entered. Your API key isn't stored anywhere, it's only used for that request.

## How to use the app
### Option A: Demo shipments
1. Open the website
2. Insert one of the three demo tracking numbers:
   - LOCKER-88412-DEMO
   - POST-3094821US-DEMO
   - INTL-774920195-DEMO
3. Click the "Track" button

### Option B: Using the API key
1. Get your API key from Ship24:
   - Go to [your Ship24 dashboard](https://dashboard.ship24.com) and register/login
   - In the side panel, select Organization > Subscriptions > Tracking API (Per-call plans)
   - **You need the per-call plan.** The free per-shipment plan won't work and gives a "No active subscription" error
   - Select the free tier and navigate to "Developers" to copy your API key
2. Paste it in [the website](https://samvale-tech.github.io/ship24-tracker/) together with your tracking number
3. Click the "Track" button

## Running it locally
Don't try opening the app directly through the `index.html` file, as modern browsers block module imports on file:// and only allow them over http://.

If you want to try it locally:

### Option A: Live Server
On the Live Server (by Ritwick Dey) VS Code extension right-click `index.html` and choose "Open with live server"

### Option B: Python script
1. Run `python3 -m http.server 8000` in the project folder
2. Open `http://localhost:8000`

## Limitations
- Ship24 doesn't always detect the carrier by itself, so some numbers may return "No tracking info found"
- Packages with few scans show few events

## Why I made this
I built this app as a practical web project to practice working with external APIs in JavaScript and to polish my HTML and Tailwind knowledge.
