const calculateStatistics = (data) => {

  const errors = data.map(d =>
    d.forecastGeneration - d.actualGeneration
  );

  if (errors.length === 0) {
    return {
      meanError: 0,
      medianError: 0,
      p99Error: 0
    };
  }

  const sorted = [...errors].sort((a, b) => a - b);

  const meanError =
    errors.reduce((sum, val) => sum + val, 0) / errors.length;

    const mid = Math.floor(sorted.length / 2);

    const medianError =
    sorted.length % 2 !== 0
        ? sorted[mid]
        : (sorted[mid - 1] + sorted[mid]) / 2;

  const p99Index =
    Math.floor(sorted.length * 0.99);

  const p99Error =
    sorted[p99Index];

  return {
    meanError,
    medianError,
    p99Error
  };
};

module.exports = {
  calculateStatistics
};