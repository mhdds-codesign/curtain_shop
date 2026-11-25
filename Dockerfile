# ==========================================
# Stage 1: Build React 18 + Vite Frontend
# ==========================================
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build

# ==========================================
# Stage 2: PHP 8.3 + Apache + Laravel 11 Runtime
# ==========================================
FROM php:8.3-apache

# Install system dependencies and required PHP extensions
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    unzip \
    libsqlite3-dev \
    libzip-dev \
    libonig-dev \
    libxml2-dev \
    && docker-php-ext-install pdo pdo_sqlite pdo_mysql mbstring xml bcmath zip \
    && a2enmod rewrite headers \
    && rm -rf /var/lib/apt/lists/*

# Install Composer 2
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Install Laravel PHP dependencies first for layer caching
COPY backend/composer.json backend/composer.lock ./backend/
RUN composer install \
    --working-dir=/var/www/html/backend \
    --no-dev \
    --prefer-dist \
    --no-interaction \
    --optimize-autoloader \
    --no-scripts

# Copy Laravel backend source
COPY backend/ ./backend/

# Copy built React SPA static assets into Laravel public/
COPY --from=frontend-builder /app/dist/. ./backend/public/

# Ensure Laravel writable directories exist & optimize autoloader
RUN mkdir -p \
    /var/www/html/backend/storage/framework/cache/data \
    /var/www/html/backend/storage/framework/sessions \
    /var/www/html/backend/storage/framework/views \
    /var/www/html/backend/storage/logs \
    /var/www/html/backend/bootstrap/cache \
    && composer dump-autoload --working-dir=/var/www/html/backend --optimize --no-scripts

# Configure Apache VirtualHost and Entrypoint (strip CRLF for Linux safety)
COPY docker/000-default.conf /etc/apache2/sites-available/000-default.conf
COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/entrypoint.sh \
    && chmod +x /usr/local/bin/entrypoint.sh

# Default production environment variables for Render / Docker
ENV PORT=8000 \
    APP_ENV=production \
    APP_DEBUG=false \
    DB_CONNECTION=sqlite \
    DB_DATABASE=/var/www/html/backend/database/database.sqlite \
    SESSION_DRIVER=file \
    CACHE_STORE=file \
    QUEUE_CONNECTION=sync \
    LOG_CHANNEL=stderr

EXPOSE 8000

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
