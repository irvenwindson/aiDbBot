# Node.js Web Chatbot with OpenAI and MSSQL

Build a Node.js web application that lets users ask natural-language questions about data stored in a Microsoft SQL Server database. The system should use an OpenAI web LLM to:

1. understand the user’s intent,
2. generate the appropriate SQL query,
3. execute the query against MSSQL,
4. interpret the returned data,
5. reply to the user in a natural-language format inside the web chatbot UI.

## Objective

Create a simple but production-ready web chatbot that converts natural language into SQL, runs the SQL, and presents the answer back to the end user in the browser.

## Core Requirements

- A Node.js backend service
- A browser-based web chatbot UI
- Connection to an OpenAI web LLM
- Access to a Microsoft SQL Server database
- Natural-language input from the user
- SQL generation by the LLM
- Safe execution of the generated SQL
- Result formatting and response delivery back to the chat UI

## Recommended Stack

- Node.js
- Express.js for the web server
- Microsoft SQL Server driver such as `mssql`
- OpenAI SDK or direct HTTP integration to the OpenAI web API
- HTML/CSS/JavaScript frontend, or a lightweight React frontend if needed
- Environment variables managed through `.env`

## Architecture

1. The user enters a question in the web chat UI.
2. The backend receives the request.
3. The backend sends the user question plus database schema context to the OpenAI LLM.
4. The LLM returns a SQL statement that matches the user’s request.
5. The backend validates and executes the SQL against MSSQL.
6. The backend sends the query result back to the LLM for explanation or summarization.
7. The final answer is returned to the browser and displayed in the chatbot conversation.

## Suggested Project Structure

```text
project/
  package.json
  .env
  src/
    app.js
    server.js
    routes/
      chat.js
    services/
      openaiService.js
      sqlService.js
    utils/
      schemaPrompt.js
      validateSql.js
  public/
    index.html
    styles.css
    app.js
```

## Implementation Notes

### 1. Backend

- Expose an endpoint such as `/api/chat`.
- Accept JSON input with the user message.
- Build a prompt that includes:
  - the user’s question,
  - the database schema or table descriptions,
  - instructions to generate only valid SQL.

### 2. OpenAI Integration

- Use the OpenAI API to interpret the request.
- Ask the model to return:
  - a SQL query,
  - a short explanation of what the query does,
  - optional confidence or assumptions.
- Keep the prompt constrained so the model does not invent columns or table names.

### 3. MSSQL Access

- Use a SQL Server connection string from `.env`.
- Validate the generated SQL before execution.
- Restrict the model to read-only queries where possible.
- Add limits on result size to prevent expensive or unsafe queries.

### 4. Frontend

- Show a chat interface with input and response history.
- Display the user’s message and the assistant’s answer.
- Optionally show the generated SQL for debugging.

## Security Recommendations

- Never execute arbitrary SQL without validation.
- Prefer read-only database permissions for the chatbot connection.
- Sanitize and constrain prompts to avoid schema leakage.
- Do not expose sensitive database credentials in the frontend.
- Use environment variables and a secure secret management strategy.

## Success Criteria

The project is complete when:

- a user can type a natural-language question in the web app,
- the backend can generate a SQL query using the OpenAI LLM,
- the SQL is executed against MSSQL,
- the response is returned to the user in clear natural language,
- the system handles invalid input and database errors gracefully.

## Suggested Next Steps

1. Initialize the Node.js project.
2. Create the Express server and chat endpoint.
3. Add the MSSQL connection layer.
4. Add OpenAI prompt orchestration.
5. Build the web chat UI.
6. Verify end-to-end behavior with a small test dataset.
