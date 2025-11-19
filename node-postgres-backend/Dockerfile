FROM node:18

# Create app directory
WORKDIR /app

# Copy package files first (for caching Docker layers)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the application code
COPY . .

# Expose application port
EXPOSE 8080

# Start server
CMD ["node", "server.js"]

