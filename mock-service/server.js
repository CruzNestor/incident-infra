const express = require("express");

const app = express();
const port = 8080;

const services = {
  "payments-service": {
    ownerEmail: "payments@company.com",
    tier: "gold"
  },
  "database-service": {
    ownerEmail: "database@company.com",
    tier: "gold"
  },
  "notification-service": {
    ownerEmail: "notification@company.com",
    tier: "gold"
  },
};

app.get("/services/:serviceId", (req, res) => {

  const service = services[req.params.serviceId];

  if (!service) {
    return res.status(404).send();
  }

  res.json(service);
});

app.listen(port, () => {
  console.log("Service catalog running");
});