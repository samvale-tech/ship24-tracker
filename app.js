import { mockShipments } from "./fakedata.js";

const trackBtn = document.getElementById("track-btn");
const trackingInput = document.getElementById("tracking-number");
const statusEl = document.getElementById("status");
const carrierEl = document.getElementById("carrier");
const timelineEl = document.getElementById("timeline");
const errorEl = document.getElementById("error");
const resultsEl = document.getElementById("results");
const apiKeyInput = document.getElementById("api-key");
const routeEl = document.getElementById("route");
const routeRowEl = document.getElementById("route-row");

const carrierNames = {};

function prettyStatus(code) {
    const text = code.replaceAll("_", " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
}

async function fetchFromShip24(apiKey, trackingNumber) {
    const response = await fetch("https://api.ship24.com/public/v1/tracking/search", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + apiKey,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ trackingNumber: trackingNumber }),
    });

    const data = await response.json();
    return data;
}

function convertShip24(data) {
    const tracking = data.data.trackings[0];

    if (tracking.events.length === 0) {
        return null;
    }

    return {
        carrier: tracking.events[0].courierCode,
        statusMilestone: tracking.shipment.statusMilestone,
        origin: tracking.shipment.originCountryCode,
        destination: tracking.shipment.destinationCountryCode,
        events: tracking.events,
    };
}

trackBtn.addEventListener("click", async function () {
    const number = trackingInput.value;
    let shipment = mockShipments[number];

    errorEl.textContent = "";
    statusEl.textContent = "";
    carrierEl.textContent = "";
    routeEl.textContent = "";
    timelineEl.innerHTML = "";
    resultsEl.classList.add("hidden");
    routeRowEl.classList.add("hidden");

    if (!shipment) {
        const apiKey = apiKeyInput.value;

        if (!apiKey) {
            errorEl.textContent = "Enter your Ship24 API key to track real shipments";
            return;
        }

        errorEl.textContent = "Loading... (can take up to a minute)";

        try {
            const data = await fetchFromShip24(apiKey, number);

            if (!data.data) {
                errorEl.textContent = "Ship24 returned an error, check the console (F12)";
                console.log(data);
                return;
            }

            shipment = convertShip24(data);
        } catch (err) {
            console.log(err);
            errorEl.textContent = "Request failed, check the console (F12)";
            return;
        }

        if (!shipment) {
            errorEl.textContent = "No tracking info found for this number yet";
            return;
        }
        if (shipment.origin && shipment.destination) {
            routeEl.textContent = shipment.origin + " → " + shipment.destination;
            routeRowEl.classList.remove("hidden");
        }
        errorEl.textContent = "";
    }

    statusEl.textContent = prettyStatus(shipment.statusMilestone);
    carrierEl.textContent = carrierNames[shipment.carrier] || shipment.carrier;

    if (shipment.origin && shipment.destination) {
        routeEl.textContent = shipment.origin + " → " + shipment.destination;
    }

    resultsEl.classList.remove("hidden");

    for (const event of shipment.events) {
        const div = document.createElement("div");
        div.className = "mt-4";

        const statusP = document.createElement("p");
        statusP.textContent = event.status;
        statusP.className = "text-2xl font-bold text-orange-300";

        const date = new Date(event.occurrenceDatetime);
        const pretty = date.toLocaleString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });

        const detailsP = document.createElement("p");
        detailsP.textContent = event.location ? pretty + " - " + event.location : pretty;

        div.append(statusP, detailsP);
        timelineEl.append(div);
    }
});