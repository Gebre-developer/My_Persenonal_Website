
FROM php:8.4-apache

# Install PostgreSQL and ZIP dependencies
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        libpq-dev \
        libzip-dev \
        unzip \
    && docker-php-ext-install pdo_pgsql zip \
    && rm -rf /var/lib/apt/lists/*

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Set project directory
WORKDIR /var/www/html

# Copy Composer files
COPY backend/composer.json backend/composer.lock ./backend/

# Install PHP dependencies
RUN composer install \
    --working-dir=/var/www/html/backend \
    --no-dev \
    --prefer-dist \
    --no-interaction \
    --optimize-autoloader

# Copy the complete project
COPY . .

# Configure Apache to use Render's port
RUN sed -i 's/^Listen 80$/Listen 10000/' /etc/apache2/ports.conf \
    && sed -i 's/<VirtualHost \*:80>/<VirtualHost *:10000>/' \
    /etc/apache2/sites-available/000-default.conf

# Expose Render port
EXPOSE 10000

# Start Apache
CMD ["apache2-foreground"]
