import { ReactGA } from "react";

// Multiple products (previously known as trackers)
ReactGA.initialize([
  {
    trackingId: "G-CZ86KXQJQ9",
    gaOptions: {}, // optional
    gtagOptions: {}, // optional
  },
  {
    trackingId: "G-CZ86KXQJQ9",
  },
]);

// Send pageview with a custom path
ReactGA.send({ hitType: "pageview", page: "/", title: "InnerWheelTest" });

// Send a custom event
//   ReactGA.event({
//     category: "your category",
//     action: "your action",
//     label: "your label", // optional
//     value: 99, // optional, must be a number
//     nonInteraction: true, // optional, true/false
//     transport: "xhr", // optional, beacon/xhr/image
//   });
