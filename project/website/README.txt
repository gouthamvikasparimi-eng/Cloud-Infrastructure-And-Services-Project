HYDRONET — SMART OVERHEAD TANK NETWORK MANAGEMENT SYSTEM

HOW TO RUN
1. Extract the ZIP file.
2. Open the extracted folder.
3. Double-click index.html, or open it with Chrome/Edge/Firefox.

FILES
- index.html : Website structure and dashboard content
- style.css  : Responsive layout and styling
- script.js  : Interactive demo behavior and simulated sensor readings

FEATURES
- Responsive dashboard layout
- Three sample overhead tanks with level indicators
- Simulated sensor refresh
- Demo pump ON/OFF control and auto-mode toggle
- Water consumption chart with week/month selector
- Alerts panel and ten project module descriptions

IMPORTANT
This is a frontend demonstration. Sensor values are simulated in JavaScript.
The pump switch does NOT control physical equipment. AWS IoT Core, Lambda,
DynamoDB, S3, SNS and CloudWatch are described in the interface but are not
connected. A real deployment requires ESP32 firmware, AWS configuration,
secure device credentials, backend/API integration and electrical safety
measures before connecting any pump hardware.
