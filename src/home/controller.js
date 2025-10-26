require("dotenv").config();
const { neon } = require("@neondatabase/serverless");

// Initialize the Neon SQL client
const sql = neon(process.env.DATABASE_URL);

/**
 * Fetches and returns data for a specific district
 * based on financial year, state name, district name, and month.
 */
const dataForDistrict = async (req, res) => {
  try {
    // 1. Destructure parameters from the query string
    const { financial_year, state_name, district_name, month } = req.query;

    // 2. Validate required parameters
    if (!financial_year || !state_name || !district_name || !month) {
      return res.status(400).json({
        error:
          "Missing required parameters: financial_year, state_name, district_name, and month are required.",
      });
    }

    // 3. Execute the query using Neon’s tagged template literal
    const result = await sql`
      SELECT *
      FROM mgnrega_data
      WHERE fin_year = ${financial_year}
        AND state_name = ${state_name}
        AND district_name = ${district_name}
        AND month = ${month};
    `;

    // 4. If no data is found, return a 404
    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "No data found for the specified criteria.",
      });
    }

    // 5. Return the result as JSON
    res.status(200).json(result[0]);

  } catch (error) {
    console.error("❌ Database query failed:", error);
    res.status(500).json({
      error: "Internal Server Error",
      details: error.message,
    });
  }
};

// Export controller function
module.exports = { dataForDistrict };
