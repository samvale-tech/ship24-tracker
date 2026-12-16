export const mockShipments = {
    "LOCKER-88412-DEMO": {
        trackingNumber: "LOCKER-88412-DEMO",
        carrier: "InPost",
        statusMilestone: "available_for_pickup",
        origin: "IT",
        destination: "IT",
        events: [
            {
                status: "Ready for pickup at locker",
                occurrenceDatetime: "2026-12-15T09:20:00Z",
                location: "Locker MIL-204, Milan, IT",
            },
            {
                status: "Arrived at pickup point",
                occurrenceDatetime: "2026-12-15T07:45:00Z",
                location: "Milan, IT",
            },
            {
                status: "Departed from sorting center",
                occurrenceDatetime: "2026-12-14T18:10:00Z",
                location: "Bologna, IT",
            },
            {
                status: "Shipment received by carrier",
                occurrenceDatetime: "2026-12-14T10:00:00Z",
                location: "Bologna, IT",
            },
        ],
    },
    "POST-3094821US-DEMO": {
        trackingNumber: "POST-3094821US-DEMO",
        carrier: "USPS",
        statusMilestone: "out_for_delivery",
        origin: "US",
        destination: "US",
        origin: "Dallas, TX, US",
        destination: "Austin",
        events: [
            {
                status: "Out for delivery",
                occurrenceDatetime: "2026-12-15T08:05:00Z",
                location: "Austin, TX, US",
            },
            {
                status: "Arrived at local delivery depot",
                occurrenceDatetime: "2026-12-15T04:30:00Z",
                location: "Austin, TX, US",
            },
            {
                status: "Departed from regional hub",
                occurrenceDatetime: "2026-12-14T15:40:00Z",
                location: "Dallas, TX, US",
            },
            {
                status: "Label created",
                occurrenceDatetime: "2026-12-13T11:00:00Z",
                location: "Dallas, TX, US",
            },
        ],
    },
    "INTL-774920195-DEMO": {
        trackingNumber: "INTL-774920195-DEMO",
        carrier: "DHL",
        statusMilestone: "in_transit",
        origin: "CN",
        destination: "IT",
        events: [
            {
                status: "Departed on international flight",
                occurrenceDatetime: "2026-12-12T14:00:00Z",
                location: "Hong Kong, HK",
            },
            {
                status: "Processed at export sorting hub",
                occurrenceDatetime: "2026-12-11T09:15:00Z",
                location: "Hong Kong, HK",
            },
            {
                status: "Departed from facility",
                occurrenceDatetime: "2026-12-10T08:30:00Z",
                location: "Shenzhen, CN",
            },
        ],
    },
};