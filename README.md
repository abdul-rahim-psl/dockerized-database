# Docker-PostgreSQL Notes App

A simple Next.js application demonstrating how to use Docker with PostgreSQL. This project is designed to help you understand the fundamentals of working with Docker, with a focus on database containerization.

## Project Overview

This application features a simple UI that:
1. Displays a list of notes stored in a PostgreSQL database
2. Allows you to input new notes which are saved to the database
3. Showcases a full-stack implementation with Next.js, Node.js, and PostgreSQL

## Prerequisites

Before you start, make sure you have the following installed:
- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)
- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Setting Up the PostgreSQL Database with Docker

### Understanding Docker for Database Management

Docker allows you to create isolated environments (containers) that package everything needed to run an application, including the code, runtime, system tools, and libraries. This project uses Docker to run PostgreSQL in a container, which offers several benefits:

1. **Isolation**: The database runs in its own container, separate from your application
2. **Consistency**: Everyone working on the project gets the same database setup
3. **Easy setup and teardown**: You can start, stop, and reset the database with simple commands
4. **No local installation needed**: You don't need to install PostgreSQL directly on your machine

### How Docker is Configured in this Project

The database configuration is defined in the `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  postgres:
    container_name: postgres_db
    image: postgres:16
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: notes_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./docker/postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    restart: unless-stopped

volumes:
  postgres_data:
```

This configuration:
- Uses the official PostgreSQL 16 image
- Sets up database credentials
- Maps the container's PostgreSQL port (5432) to the same port on your machine
- Creates a persistent volume for data storage
- Mounts an initialization SQL script to set up tables automatically
- Configures the container to restart automatically unless manually stopped

### Database Initialization

The database schema is defined in `docker/postgres/init.sql`:

```sql
CREATE TABLE IF NOT EXISTS notes (
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

This script runs when the container is first created, setting up the `notes` table.

## Running the Application

### Step 1: Start the PostgreSQL Database

```bash
docker-compose up -d
```

This command:
- Reads the docker-compose.yml file
- Downloads the PostgreSQL image if it's not already available
- Creates and starts the container in detached mode (-d)
- Sets up the volume for data persistence
- Runs the initialization script

You can verify the container is running with:

```bash
docker ps
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Run the Next.js Application

```bash
npm run dev
```

The application will be available at http://localhost:3000

## Working with the Docker Database

### Connecting to the Database

The application connects to PostgreSQL using the configuration in `src/lib/db/db.ts`:

```typescript
import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'notes_db',
  password: 'postgres',
  port: 5432,
});

export default pool;
```

### Viewing Database Data

You can connect to the database directly using:

```bash
docker exec -it postgres_db psql -U postgres -d notes_db
```

Useful PostgreSQL commands:
- `\dt` - List all tables
- `SELECT * FROM notes;` - View all notes
- `\q` - Quit the PostgreSQL console

### Managing the Docker Container

- **Stop the container**: `docker-compose stop`
- **Start the container**: `docker-compose start`
- **Remove the container**: `docker-compose down`
- **Remove container and volumes**: `docker-compose down -v`

## Project Structure

```
├── docker-compose.yml    # Docker configuration
├── docker
│   └── postgres
│       └── init.sql      # Database initialization script
├── src
│   ├── app
│   │   ├── api
│   │   │   └── notes     # API endpoints for notes
│   │   └── page.tsx      # Main application UI
│   └── lib
│       └── db
│           ├── actions.ts # Database operations
│           ├── db.ts     # Database connection
│           └── schema.ts # Database schema definitions
└── ...
```

## Learning Resources

- [Docker Documentation](https://docs.docker.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## Next Steps to Explore

1. Add environment variables for database credentials
2. Implement edit and delete functionality for notes
3. Create separate development and production Docker configurations
4. Add user authentication
