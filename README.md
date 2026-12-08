# DataDock

**A CSV Data Quality and Import Management Application**

DataDock is a web application concept designed to simplify CSV data imports and help users identify data-quality issues. The goal is to provide a clear interface for uploading CSV files, validating records, reviewing import results, and managing import history.

> **Development status:** Frontend development in progress. The current version contains an initial dashboard UI with sample data. Backend, database, authentication, and actual CSV processing are planned.

## Current Features

- Dashboard layout with sidebar navigation.
- Import summary cards.
- Recent Imports table displaying:
  - Filename
  - Import date
  - Total records
  - Successful records
  - Failed records
  - Import status
- Color-coded import status indicators.
- Responsive table with horizontal scrolling on smaller screens.

## Tech Stack

**Currently implemented**
- HTML
- CSS
- JavaScript
- React
- Vite

**Planned**
- Node.js
- Express.js
- PostgreSQL
- REST APIs
- Authentication and authorization

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Gauravsonawane03/datadock.git
   ```

2. Navigate to the project directory:

   ```bash
   cd datadock
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Project Structure

```text
datadock/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   └── Workspace.jsx
│   ├── pages/
│   │   └── Dashboard.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Planned Features

- CSV file upload interface.
- CSV parsing and data validation.
- Import history and detailed import reports.
- Identification of invalid records and data-quality issues.
- User authentication and protected workspaces.
- Backend API integration.
- Persistent storage using PostgreSQL.
- Dashboard statistics based on actual import data.
- Testing and deployment.

## Project Goals

DataDock is being developed as a practical full-stack software engineering project, with an emphasis on clean code, maintainable architecture, data validation, error handling, and reliable application behavior.

The project will evolve incrementally from a frontend prototype into a functional full-stack application.

## License

This project is currently under development.