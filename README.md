# MeetReserv

## Description
MeetReserv is a simple web application for meeting room reservations built with Nuxt 3.  
Users can view schedules, create new reservations, and delete bookings through a clean and responsive interface.

## Features
- View meeting room schedules
- Create new reservations
- Delete reservations
- Responsive layout for desktop and mobile

## Technologies
- Nuxt 3
- Node.js
- JavaScript (ES6)
- HTML & CSS
- Docker

## Running Locally (from ZIP)

1. Extract the ZIP file to your desired location.
2. Open terminal / PowerShell and navigate to the project folder:
    ```bash
    cd path/to/meetreserv
    ```
3. Install dependencies:
    ```bash
    npm install
    ```
4. Run development server:
    ```bash
    npm run dev
    ```
5. Open browser and go to:
    ```
    http://localhost:3000
    ```

---

## Running with Docker

1. Build Docker image:
    ```bash
    docker build -t meetreserv .
    ```
2. Run Docker container:
    ```bash
    docker run -p 3000:3000 meetreserv
    ```
3. Open browser and go to:
    ```
    http://localhost:3000
    ```

---

## Project Structure
