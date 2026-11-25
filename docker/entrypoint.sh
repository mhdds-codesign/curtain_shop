#!/usr/bin/env bash
set -e

PORT="${PORT:-8000}"

# Configure Apache to listen on dynamic Render PORT
sed -i "s/Listen [0-9]\+/Listen ${PORT}/g" /etc/apache2/ports.conf || true
if ! grep -q "Listen ${PORT}" /etc/apache2/ports.conf; then
    echo "Listen ${PORT}" > /etc/apache2/ports.conf
fi
sed -i "s/<VirtualHost \*:[0-9]*>/<VirtualHost *:${PORT}>/g" /etc/apache2/sites-available/000-default.conf || true

cd /var/www/html/backend

# Ensure runtime directories exist
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache

# Ensure .env exists
if [ ! -f .env ] && [ -f .env.example ]; then
    cp .env.example .env
fi

# Ensure APP_KEY exists
if [ -f .env ] && ! grep -q "^APP_KEY=base64:" .env 2>/dev/null; then
    php artisan key:generate --force || true
fi

# Initialize SQLite file and ensure file-based session/cache drivers when using sqlite
if [ "${DB_CONNECTION:-sqlite}" = "sqlite" ]; then
    DB_PATH="${DB_DATABASE:-/var/www/html/backend/database/database.sqlite}"
    mkdir -p "$(dirname "$DB_PATH")"
    touch "$DB_PATH"
    if [ -f .env ]; then
        sed -i "s|^DB_CONNECTION=.*|DB_CONNECTION=sqlite|" .env || true
        sed -i "s|^DB_DATABASE=.*|DB_DATABASE=${DB_PATH}|" .env || true
        sed -i "s|^SESSION_DRIVER=.*|SESSION_DRIVER=file|" .env || true
        sed -i "s|^CACHE_STORE=.*|CACHE_STORE=file|" .env || true
        sed -i "s|^QUEUE_CONNECTION=.*|QUEUE_CONNECTION=sync|" .env || true
    fi
fi

chown -R www-data:www-data storage bootstrap/cache database || true
chmod -R 775 storage bootstrap/cache database || true

# Run package discovery, migrations & seeders safely
php artisan package:discover --ansi || true
php artisan migrate --force --seed || true

exec apache2-foreground
