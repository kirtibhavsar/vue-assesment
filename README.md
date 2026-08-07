# Full Stack Tree Graph Visualizer

A full-stack web application built with Vue 3, TypeScript, Vite, Express, and D3.js. The frontend renders an interactive tree graph, while the backend provides graph data through a REST API.

## Features

- Vue 3 + TypeScript frontend
- D3.js tree layout visualization
- Express backend serving graph data
- Axios for client-side API requests
- Local development start script for frontend and backend together

## Repository Structure

```text
Vue-assesment/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── public/
│   ├── src/
│   │   ├── App.vue
│   │   ├── main.ts
│   │   ├── style.css
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── DescriptionBlock.vue
│   │   │   ├── HelloWorld.vue
│   │   │   └── TreeStructure.vue
│   │   ├── composables/
│   │   │   └── useTreeData.ts
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── graph.ts
│   │   ├── utils/
│   │   │   └── d3TreeRendere.ts
│   │   └── views/
│   │       └── TreeView.vue
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── package.json
└── README.md
```

- `backend/` - Express server and API endpoint
- `frontend/` - Vue 3 + Vite client app
- `package.json` - root convenience script to start both frontend and backend concurrently

## Prerequisites

- Node.js 18+ recommended
- npm installed

## Setup

1. Open a terminal in the project root:

```bash
cd d:/Vue-assesment
```

2. Install root dependencies:

```bash
npm install
```

3. Install frontend dependencies:

```bash
cd frontend
npm install
```

4. Install backend dependencies:

```bash
cd ../backend
npm install
```

## Run the Application

From the project root, start both servers together:

```bash
npm start
```

This runs:
- frontend: `npm run dev` in `frontend/`
- backend: `node server.js` in `backend/`

Then open your browser at the Vite frontend URL shown in the terminal (commonly `http://localhost:5173`).

## Backend API

The backend exposes one endpoint:

- `GET /api/graph` - returns tree graph data as JSON

The backend currently runs on:

- `http://localhost:3000`

## Frontend Behavior

- Fetches graph data from the backend via Axios
- Uses D3 hierarchical layout to render nodes and links
- Click on a tree node to show node details in the description block

## Notes

- If you change the backend port, update `frontend/src/services/api.ts` accordingly.
- The frontend is configured as a Vite + Vue 3 TypeScript app.
- The backend is a simple Express server with CORS enabled for local development.

## Project Scripts

### Root

- `npm start` - run frontend and backend concurrently

### Frontend

- `npm run dev` - start Vite dev server
- `npm run build` - build frontend for production
- `npm run preview` - preview built frontend

### Backend

- `npm start` - run Express server

