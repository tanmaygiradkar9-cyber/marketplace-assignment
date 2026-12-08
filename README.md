# Marketplace Assignment

OLX-like marketplace: user registration, add product/service listing, and listing pages (all, category, city, city + category).

## Tech
- Backend: Spring Boot, Spring Data JPA, MySQL
- Frontend: React (Vite)

## Run
1. Create `demo/src/main/resources/application.properties` from `application.properties.example` and set your MySQL password.
2. Backend: run `DemoApplication` (port 8080). Tables and sample categories are created automatically.
3. Frontend: `cd frontend`, `npm install`, `npm run dev` (port 5173).

## Pages
- `/register`, `/add-listing`
- `/listings`, `/category/:id`, `/city/:city`, `/city/:city/category/:id`, `/listing/:id`
