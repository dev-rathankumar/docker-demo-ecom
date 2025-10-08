
# 1. First Stage: Build Stage
FROM node:20-alpine AS builder

# Update OS packages (optional but recommended for security)
RUN apk update && apk upgrade

WORKDIR /app

# Copy only package files first to use Docker cache
COPY package*.json ./

# Install dependencies
RUN npm install && npm rebuild esbuild

COPY . .

# Build the production version
RUN npm run build


# 2. Second Stage: Serve Stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom NGINX configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 (HTTP)
EXPOSE 80

# Run NGINX in foreground
CMD ["nginx", "-g", "daemon off;"]