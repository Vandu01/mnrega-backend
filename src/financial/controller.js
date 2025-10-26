require("dotenv").config();
const { neon } = require("@neondatabase/serverless");

// Initialize the Neon SQL client
const sql = neon(process.env.DATABASE_URL);

/**
 * Fetches and returns data for a specific district
 * based on financial year, state name, district name, and month.
 */
const financialDataForDistrict = async (req, res) => {
  try {
    // 1. Destructure parameters from the query string
    const { financial_year, state_name, district_name } = req.query;

    // 2. Validate required parameters
    if (!financial_year || !state_name || !district_name ) {
      return res.status(400).json({
        error:
          "Missing required parameters: financial_year, state_name, district_name",
      });
    }

    // 3. Execute the query using Neon’s tagged template literal
    const result = await sql`
      SELECT *
      FROM mgnrega_data
      WHERE fin_year = ${financial_year}
        AND state_name = ${state_name}
        AND district_name = ${district_name};
    `;

    // 4. If no data is found, return a 404
    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "No data found for the specified criteria.",
      });
    }

    // 5. Return the result as JSON
    res.status(200).json(result);

  } catch (error) {
    console.error("❌ Database query failed:", error);
    res.status(500).json({
      error: "Internal Server Error",
      details: error.message,
    });
  }
};

const financialDataForTwoDistricts = async (req, res) => {
  try {
    // 1. Extract and validate query parameters
    const { financial_year, state_name, district_name_first, district_name_second } = req.query;

    if (!financial_year || !state_name || !district_name_first || !district_name_second) {
      return res.status(400).json({
        error: "Missing required parameters: financial_year, state_name, district_name_first, district_name_second",
      });
    }

    // 2. Execute query safely (Neon tagged template handles SQL injection prevention)
    const result = await sql`
      SELECT *
      FROM mgnrega_data
      WHERE fin_year = ${financial_year}
        AND state_name = ${state_name}
        AND district_name IN (${district_name_first}, ${district_name_second});
    `;

    // 4. If no data is found, return a 404
    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "No data found for the specified criteria.",
      });
    }

    // 4. Return the rows (Neon returns { rows: [...] })
    return res.status(200).json(result);

  } catch (error) {
    console.error(" Database query failed:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      details: error.message,
    });
  }
};


const financialDataForTwoYears = async (req, res) => {
  try {
    // 1. Extract and validate query parameters
    const { state_name, district_name, financial_year_first, financial_year_second } = req.query;

    if (!district_name || !state_name || !financial_year_first || !financial_year_second) {
      return res.status(400).json({
        error: "Missing required parameters: financial_year, state_name, district_name_first, district_name_second",
      });
    }

    // 2. Execute query safely (Neon tagged template handles SQL injection prevention)
    const result = await sql`
      SELECT *
      FROM mgnrega_data
      WHERE district_name = ${district_name}
        AND state_name = ${state_name}
        AND fin_year IN (${financial_year_first}, ${financial_year_second});
    `;

    // 4. If no data is found, return a 404
    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "No data found for the specified criteria.",
      });
    }

    // 4. Return the rows (Neon returns { rows: [...] })
    return res.status(200).json(result);

  } catch (error) {
    console.error(" Database query failed:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      details: error.message,
    });
  }
};


// Export controller function
module.exports = {financialDataForDistrict,
    financialDataForTwoDistricts,
    financialDataForTwoYears
};
