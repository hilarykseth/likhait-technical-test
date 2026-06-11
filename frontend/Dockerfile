FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies and the Linux/musl native rollup binary required in Alpine containers
RUN npm install && npm install @rollup/rollup-linux-x64-musl --save-optional

# Copy the rest of the application
COPY . .

# Expose port
EXPOSE 5173

# Start the development server
CMD ["npm", "run", "dev", "--", "--host"]