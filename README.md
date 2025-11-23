# Smart Traffic Light Frontend

A web-based traffic light monitoring UI built with HTML, CSS, and vanilla JavaScript.

## Features

- Real-time display of traffic light status for 3 lanes (A, B, C)
- Mode switching between AUTO and MANUAL
- Manual control buttons for each lane in MANUAL mode
- Live log panel showing traffic events
- Responsive design with clean UI

## Project Structure

```
web/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Stylesheet
└── js/
    ├── app.js          # Main application logic
    ├── api.js          # API functions 
    ├── ui.js           # UI rendering functions
    ├── log.js          # Log handling
    └── mode.js         # Mode switching logic
    └── tabs.js         # Tabs Components logic
    └── history.js      # Density History handling
```

## How to Run

1. Clone or download the project files
2. Open `web/index.html` in a web browser
3. The UI will start polling for data automatically

## API Endpoints (Mocked)

The application includes mocked API functions for standalone operation:

- `GET /status` - Returns current traffic light status
- `GET /mode` - Returns current mode (smart/manual)
- `POST /mode` - Updates the mode
- `POST /manual-control` - Manual signal control
- `GET /logs` - Returns log entries

## Browser Support

Works in all modern browsers that support ES6 features.
