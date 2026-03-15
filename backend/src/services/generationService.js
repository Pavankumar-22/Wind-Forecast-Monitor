const actualRepo = require("../repositories/actualGenerationRepository");
const forecastRepo = require("../repositories/forecastGenerationRepository");
const { processForecastData } = require("./forecastProcessingService");
const {calculateStatistics} = require("../utils/statisticsUtils");

const getGenerationData = async ({ startTime, endTime, horizon }) => {

  const actualData = await actualRepo.fetchActualGeneration({ startTime, endTime });

  const forecastData = await forecastRepo.fetchForecastGeneration({ startTime, endTime });

  const processedData = processForecastData(
    actualData,
    forecastData,
    Number(horizon),
  );

  const stats = calculateStatistics(processedData);

    console.log("actualData length:", actualData.length);
    console.log("forecastData length:", forecastData.length);
    console.log("processedData length:", processedData.length);
    return {
        data: processedData,
        statistics: stats
    };
};

module.exports = {
  getGenerationData
};