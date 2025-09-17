# Use official Node.js LTS image
FROM node:18

# Set working directory
WORKDIR /app

# Copy all backend files
COPY . .

# Install dependencies
RUN npm install

# Expose backend port
EXPOSE 5000

# Start the server
CMD ["node", "server.js"]
