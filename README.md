# AI Chatbot Full-Stack Project

Backend: **Spring Boot (Java, Maven)** on port **8080**  
Frontend: **React + Vite + Tailwind CSS** on port **3000**

The backend uses the official **Anthropic Java SDK** to call the Claude API.

## Prerequisites

- Java 17+
- Maven 3.9+
- Node.js 18+ and npm
- Anthropic API key set as environment variable `ANTHROPIC_API_KEY`

On Windows PowerShell:

```powershell
$env:ANTHROPIC_API_KEY = "your_api_key_here"
```

## Backend (Spring Boot)

Project folder: `backend`

### Run backend

```powershell
cd backend
mvn spring-boot:run
```

The API will be available at:

- `POST http://localhost:8080/api/chat`

Request body:

```json
{
  "message": "Hello!"
}
```

Response body:

```json
{
  "reply": "Claude's response here"
}
```

## Frontend (React + Tailwind)

Project folder: `frontend`

### Install dependencies and run dev server

```powershell
cd frontend
npm install
npm run dev
```

The app will start on:

- `http://localhost:3000`

## Folder Structure (High Level)

- `backend/`
  - `pom.xml`
  - `src/main/java/com/example/chatbot/`
    - `ChatbotApplication.java`
    - `config/WebConfig.java`
    - `controller/ChatController.java`
    - `dto/ChatRequest.java`
    - `dto/ChatResponse.java`
    - `service/ClaudeClientService.java`
  - `src/main/resources/application.properties`
- `frontend/`
  - `package.json`
  - `vite.config.js`
  - `tailwind.config.js`
  - `postcss.config.js`
  - `index.html`
  - `src/`
    - `main.jsx`
    - `App.jsx`
    - `index.css`

