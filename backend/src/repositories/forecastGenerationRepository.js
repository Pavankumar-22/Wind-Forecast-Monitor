const apiConfig = require("../config/apiConfig");

const fetchForecastGeneration = async ({ startTime, endTime }) => {

  const url =
  `${apiConfig.BMRS_BASE_URL}/${apiConfig.FORECAST_GENERATION_DATASET}?startTime=${startTime}&endTime=${endTime}&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch forecast generation data");
  }

  const data = await response.json();

  return data.data || [];
};

module.exports = {
  fetchForecastGeneration
};