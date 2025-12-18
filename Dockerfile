# Stage 2: Docker Containerization
# Multi-stage build for optimized production image

# Build stage (not needed yet, but good practice for future)
FROM nginx:alpine as production

# Set working directory
WORKDIR /usr/share/nginx/html

# Remove default nginx static assets
RUN rm -rf ./*

# Copy our website files
COPY index.html .
COPY style.css .
COPY script.js .
COPY README.md .

# Copy custom nginx configuration (we'll create this next)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]