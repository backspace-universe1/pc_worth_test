## Tool Versions
 - Composer 2.8
 - Php 7.4
 - Laravel 8
 - Node 18.1
 - Mysql 10.4
 - Apache 2.4

## Current Features
- Product Management
- User Auth with Passport
- Form Request
- Collection
- Daily Report every evening
  
## How to run the source code
- Git clone repository.
- cd repo folder
- cp .env.example `.env`
- open `.env` and update DB_DATABASE credential
- run `composer install`
- run `npm install`
- run `php artisan key:generate`
- run `php artisan migrate:fresh --seed`
- run `php artisan serve`