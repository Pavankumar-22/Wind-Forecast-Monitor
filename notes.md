wind-forecast-monitor/
│
├── backend/                         # Node.js + Express API server
│
│   ├── src/
│   │
│   │   ├── server.js                # Application entry point (starts Express server)
│   │   ├── app.js                   # Express app configuration and middleware setup
│   │
│   │   ├── config/                  # Centralized configuration
│   │   │   ├── apiConfig.js         # BMRS API endpoints and external service configs
│   │   │   └── envConfig.js         # Environment configuration (ports, base URLs)
│   │
│   │   ├── routes/                  # API route definitions
│   │   │   └── generationRoutes.js  # Defines endpoints for generation and forecast data
│   │
│   │   ├── controllers/             # Handles HTTP request/response logic
│   │   │   └── generationController.js
│   │
│   │   ├── services/                # Business logic layer
│   │   │   ├── generationService.js
│   │   │   └── forecastProcessingService.js
│   │
│   │   ├── repositories/            # Data access layer (external APIs)
│   │   │   ├── actualGenerationRepository.js
│   │   │   └── forecastGenerationRepository.js
│   │
│   │   ├── utils/                   # Shared helper utilities
│   │   │   ├── dateUtils.js         # Date calculations (horizon limits, parsing)
│   │   │   ├── chartFormatter.js    # Convert backend data into chart-ready format
│   │   │   └── statisticsUtils.js   # Error metrics (mean, median, p99)
│   │
│   │   └── middleware/              # Express middleware
│   │       ├── requestLogger.js     # Logs API requests
│   │       └── errorHandler.js      # Global error handler
│
│   └── package.json
│
│
├── frontend/                        # React dashboard (Vite)
│
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│
│   └── src/
│
│       ├── main.jsx                 # React application bootstrap
│       ├── App.jsx                  # Root component and layout
│
│       ├── pages/                   # Top-level application pages
│       │   └── Dashboard.jsx        # Main forecast monitoring interface
│
│       ├── components/              # Reusable UI components
│       │   ├── GenerationChart.jsx  # Chart displaying actual vs forecast data
│       │   ├── HorizonSlider.jsx    # Slider for forecast horizon selection
│       │   ├── DateRangePicker.jsx  # Date range selection UI
│       │   └── StatsPanel.jsx       # Displays error statistics
│
│       ├── hooks/                   # Custom React hooks
│       │   └── useGenerationData.js # Handles data fetching and state logic
│
│       ├── api/                     # Frontend API communication layer
│       │   └── generationApi.js     # HTTP calls to backend endpoints
│
│       ├── utils/                   # Frontend utilities
│       │   └── chartDataFormatter.js# Transform API response into chart structure
│
│       └── styles/                  # Global and component styling
│           └── dashboard.css
│
│
├── analysis/                        # Data analysis and research work
│
│   ├── wind_forecast_analysis.ipynb # Jupyter notebook for forecast error analysis
│   └── data_loader.py               # Helper script to retrieve datasets for analysis
│
│
├── docs/                            # Supporting documentation
│
│   ├── architecture.md              # Explanation of system architecture
│   └── api-spec.md                  # Description of backend API endpoints
│
│
├── README.md                        # Project overview and setup instructions
├── .gitignore
└── demo-notes.md                    # Notes for the demo video presentation




Backend Implementation Notes
Wind Forecast Monitoring App
1. Project Goal

The goal of this application is to help users understand the accuracy of wind power forecasts by comparing:

Actual wind generation

Forecasted wind generation

The application allows users to:

Select a time range

Configure a forecast horizon

Visualize forecast vs actual generation

Analyze forecast error statistics

The backend retrieves data from the Elexon BMRS datasets, processes the data, and sends structured results to the frontend dashboard.

2. Backend Architecture

The backend follows a layered architecture, where responsibilities are separated across multiple modules.

Client Request
      ↓
Routes
      ↓
Controllers
      ↓
Services
      ↓
Repositories (External APIs)
      ↓
Data Processing Utilities
      ↓
Response
Benefits

Clear separation of concerns

Maintainable codebase

Easier debugging

Better extensibility

3. Folder Structure
backend/src

server.js
app.js

config/
   apiConfig.js

routes/
   generationRoutes.js

controllers/
   generationController.js

services/
   generationService.js
   forecastProcessingService.js

repositories/
   actualGenerationRepository.js
   forecastGenerationRepository.js

utils/
   statisticsUtils.js
   dateUtils.js
   chartFormatter.js
4. Data Sources

The system retrieves data from the Elexon BMRS APIs.

Actual Generation Dataset

Dataset: FUELHH

Fields used:

startTime

generation

fuelType = WIND

This dataset contains actual wind generation measurements recorded every 30 minutes.

Forecast Dataset

Dataset: WINDFOR

Fields used:

startTime

publishTime

generation

This dataset contains forecasted wind generation values.

Multiple forecasts may exist for the same target time because forecasts are updated throughout the day.

5. Backend Data Flow

The backend processes data in several steps.

Step 1 – Fetch Data

Repositories retrieve raw datasets from BMRS:

Actual generation data

Forecast generation data

Step 2 – Filter Data by Time Range

Since the BMRS streaming endpoints return recent records, the backend filters the dataset locally.

Only records within:

startTime → endTime

are processed.

Step 3 – Forecast Matching

The system must select the correct forecast for each actual generation record.

For each actual generation timestamp, the backend:

Finds forecasts with the same target time (startTime)

Selects forecasts published at least horizon hours before the target time

Example
Target time = 18:00
Horizon = 4 hours

Valid forecasts must be published before:

18:00 − 4h = 14:00
6. Forecast Processing Optimization

To avoid expensive repeated filtering, forecasts are grouped using a Map structure.

Map<startTime, forecastRecords[]>

This allows fast lookup of forecasts corresponding to each target time.

Benefits

Avoids nested filtering loops

Improves performance significantly

Reduces complexity from O(n × m) to O(n)

7. Fallback Strategy

Due to limitations of the BMRS WINDFOR streaming API, historical forecasts satisfying the horizon condition are sometimes unavailable.

This occurs because the API often returns only the latest forecast publications.

Implemented Fallback

If no forecast satisfies the horizon rule:

Select forecasts published before the target time

Choose the latest available forecast

This ensures the system still produces meaningful comparisons between:

actual generation

forecast generation

8. Forecast Error Calculation

After matching forecasts with actual generation, the system calculates forecast error.

error = forecastGeneration − actualGeneration

Each data record contains:

startTime
actualGeneration
forecastGeneration
error
9. Statistical Analysis

To evaluate forecast performance, the system calculates summary statistics.

Statistics computed:

Mean Error

Median Error

P99 Error

These metrics help understand:

overall forecast bias

typical forecast deviation

extreme forecast errors

Implementation location:

utils/statisticsUtils.js
10. Backend API Endpoint
GET /api/generation
Query Parameters

startTime

endTime

horizon

Example request:

/api/generation?startTime=2024-01-01T00:00Z&endTime=2024-01-02T00:00Z&horizon=4
11. API Response Structure

Example response:

{
  "data": [
    {
      "startTime": "2024-01-01T00:00:00Z",
      "actualGeneration": 4300,
      "forecastGeneration": 4200,
      "error": -100
    }
  ],
  "statistics": {
    "meanError": -80,
    "medianError": -65,
    "p99Error": 450
  }
}
12. Backend Implementation Status

The backend currently supports:

Fetching wind generation data

Fetching forecast data

Filtering records by time range

Forecast horizon selection

Optimized forecast matching

Fallback strategy for missing forecasts

Forecast error calculation

Statistical analysis

Clean layered architecture

13. Next Steps

Remaining work:

Frontend

Dashboard

Generation chart

Date range picker

Horizon slider

Statistics panel

Analysis

Jupyter notebook for forecast error analysis

Wind generation reliability study

Deployment

Deploy application to Vercel / Heroku

14. Notes

These notes describe the backend design and implementation and will later be used to create the final project README.