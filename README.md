#install with composer
composer install
#install with npm
npm install
#copy .env.example to .env
cp .env.example .env
#generate key
php artisan key:generate
#link storage
php artisan storage:link
#run server
composer run dev
