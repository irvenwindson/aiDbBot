const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function buildSystemPrompt() {
  return `You are a SQL generation assistant for an MSSQL database.
Generate only valid read-only SQL queries for the user's request.
Use the schema below when available:
${process.env.DB_SCHEMA || 'No schema provided.'}
Return only a SQL statement in plain text. Do not include explanations.`;
}

async function generateSql(message) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is missing. Set the API key in the .env file.');
  }

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: buildSystemPrompt() },
      { role: 'user', content: message }
    ],
    temperature: 0
  });

  const sqlQuery = completion.choices[0]?.message?.content?.trim();
  if (!sqlQuery) {
    throw new Error('No SQL returned by OpenAI');
  }

  return sqlQuery;
}

module.exports = { generateSql };
