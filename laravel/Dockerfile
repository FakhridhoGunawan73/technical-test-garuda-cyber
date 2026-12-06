
# Menggunakan PHP 8.5 dengan Apache sebagai base image.
FROM php:8.5-apache

# Menginstal library sistem yang dibutuhkan oleh ekstensi PHP.
RUN apt-get update && apt-get install -y \
    libpq-dev \
    libzip-dev \
    libonig-dev \
    unzip \
    zip \
    git \
    curl \
    && docker-php-ext-install pdo pdo_pgsql mbstring zip \
    && rm -rf /var/lib/apt/lists/*

# Mengaktifkan Apache mod_rewrite untuk mendukung routing Laravel.
RUN a2enmod rewrite

# Mengarahkan Apache ke folder public milik Laravel.
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public

RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' \
    /etc/apache2/sites-available/*.conf \
    /etc/apache2/apache2.conf \
    /etc/apache2/conf-available/*.conf

# Menentukan folder kerja aplikasi di dalam container.
WORKDIR /var/www/html

# Menyalin seluruh kode Laravel ke dalam container.
COPY . .

# Menginstal dependency PHP berdasarkan composer.lock.
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

RUN composer install --no-interaction --prefer-dist --optimize-autoloader

# Mengatur hak akses folder penyimpanan Laravel.
RUN chown -R www-data:www-data storage bootstrap/cache
