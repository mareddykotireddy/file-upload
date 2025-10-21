# Stage 1: Build
FROM node:lts-alpine AS build
WORKDIR /usr/src/app

# Copy the package files and install dependencies
COPY package*.json ./
RUN npm install --production --silent

# Copy the rest of the application files
COPY . .

# Build the application
RUN npm run build

# Stage 2: Serve the application
FROM node:lts-alpine
WORKDIR /usr/src/app

# Copy the built application from the build stage
COPY --from=build /usr/src/app /usr/src/app

# Expose port 3000 for the application
EXPOSE 3000

# Start the application
CMD ["npm", "start"]