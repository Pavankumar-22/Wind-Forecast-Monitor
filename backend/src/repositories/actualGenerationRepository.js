const apiConfig = require("../config/apiConfig");

const fetchActualGeneration = async () => {

  const url =
    `${apiConfig.BMRS_BASE_URL}/${apiConfig.ACTUAL_GENERATION_DATASET}?fuelType=WIND&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch actual generation data");
  }

  const data = await response.json();

  return data.data || [];
};

module.exports={
    fetchActualGeneration
}