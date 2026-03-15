const generationService = require("../services/generationService");

const getGenerationData = async (req, res) => {
  try {
    const { startTime, endTime, horizon } = req.query;

    const data = await generationService.getGenerationData({
      startTime,
      endTime,
      horizon
    });

    res.status(200).json(data);

  } catch (error) {
    console.error("Error fetching generation data:", error);
    res.status(500).json({
      message: "Failed to fetch generation data"
    });
  }
};

module.exports = {
  getGenerationData
};