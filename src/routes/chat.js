const express = require('express');
const { generateSql } = require('../services/openaiService');
const { executeReadQuery } = require('../services/sqlService');
const { isSafeSql } = require('../utils/validateSql');

const router = express.Router();

async function runChat(message) {
  const sqlQuery = await generateSql(message);

  if (!isSafeSql(sqlQuery)) {
    throw new Error('The generated SQL is not safe for read-only execution.');
  }

  const rows = await executeReadQuery(sqlQuery);

  return {
    sql: sqlQuery,
    rows
  };
}

router.post('/chat', async (req, res) => {
  const { message } = req.body || {};

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'A non-empty message is required.' });
  }

  try {
    const result = await runChat(message);

    const reply = result.rows.length > 0
      ? `I found ${result.rows.length} row(s). Here is the data: ${JSON.stringify(result.rows, null, 2)}`
      : 'No rows were returned for that query.';

    return res.json({
      reply,
      sql: result.sql,
      rows: result.rows
    });
  } catch (error) {
    console.error(error);

    if (!process.env.OPENAI_API_KEY || !process.env.DB_SERVER || !process.env.DB_DATABASE || !process.env.DB_USER || !process.env.DB_PASSWORD) {
      return res.status(503).json({
        error: 'The chatbot is not fully configured yet. Copy .env.example to .env and fill in the OpenAI and MSSQL settings.'
      });
    }

    return res.status(500).json({
      error: error.message || 'Something went wrong while processing your request.'
    });
  }
});

module.exports = router;
