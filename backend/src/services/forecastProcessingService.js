const processForecastData = (actualData, forecastData, horizon) => {

  const result = [];
  const horizonMs = horizon * 60 * 60 * 1000;

  // Create a map of forecasts grouped by startTime
  const forecastMap = new Map();

  forecastData.forEach(f => {
    const key = new Date(f.startTime).toISOString().slice(0,16);

    if (!forecastMap.has(key)) {
      forecastMap.set(key, []);
    }

    forecastMap.get(key).push(f);
  });

  actualData.forEach(actual => {

    const targetTime = new Date(actual.startTime);
    const key = targetTime.toISOString().slice(0,16);

    const matchingForecasts = forecastMap.get(key);

    if (!matchingForecasts || matchingForecasts.length === 0) return;

    // Step 1: forecasts satisfying horizon rule
    let validForecasts = matchingForecasts.filter(f => {
      const publishTime = new Date(f.publishTime);
      return publishTime.getTime() <= (targetTime.getTime() - horizonMs);
    });

    // Step 2: fallback if none satisfy horizon
    if (validForecasts.length === 0) {
      validForecasts = matchingForecasts.filter(f => {
        const publishTime = new Date(f.publishTime);
        return publishTime < targetTime;
      });
    }

    if (validForecasts.length === 0) return;

    // Select the latest publishTime
    validForecasts.sort(
      (a, b) => new Date(b.publishTime) - new Date(a.publishTime)
    );

    const selected = validForecasts[0];

    result.push({
      startTime: actual.startTime,
      actualGeneration: actual.generation,
      forecastGeneration: selected.generation,
      error: selected.generation - actual.generation
    });

  });

  return result;
};

module.exports = {
  processForecastData
};