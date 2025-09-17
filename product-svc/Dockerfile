# Use official Node.js LTS image
FROM node:18

# Set working directory
WORKDIR /app

# Copy all frontend files
COPY . .

# Install dependencies
RUN npm install

# Expose frontend port
EXPOSE 3000

# Start the React app
CMD ["npm", "start"]
