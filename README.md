## Project setup

## Navigate inside the Server Directory
`````
cd Server
`````

`````
npm install
`````

## Set your sensitive information in your .env file (use the .env.example as an example);
`````
PORT=8080
HOST_URL=http://localhost:8080/
APP_TITLE=EDOCENTE

# PostgreSQL Database Config - Required
DB_HOST= localhost
DB_PORT= 
DB_USER= tania
DB_PASS= tania20
DB_DATABASE= EvaluacionDocente

# Optional
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=
`````

## Run
`````
npm start

`````

## Usage
`````
Open http://localhost:8080/
`````
