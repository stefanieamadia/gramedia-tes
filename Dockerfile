# Use lightweight Node.js image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json first
# This helps to cache npm install layer
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all source code to the container
COPY . .

# Build Nuxt 3 application
RUN npm run build

# Expose default Nuxt 3 port
EXPOSE 3000

# Run the Nuxt 3 production server
CMD ["npm", "run", "start"]
