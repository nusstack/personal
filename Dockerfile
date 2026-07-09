# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install all dependencies (dev + production)
RUN npm install

# Verify Tailwind installation
RUN npx tailwindcss --version || echo "Tailwind not found"

# Copy source code
COPY . .

# Build with explicit NODE_ENV
RUN NODE_ENV=development npm run build

# Debug: Check the built CSS file
RUN cat /app/dist/assets/*.css 2>/dev/null | head -5 || echo "No CSS files found"

# Production stage - Nginx serving static files
FROM nginx:alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy built files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
