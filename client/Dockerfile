# --- build stage ---
FROM node:20-alpine AS build
WORKDIR /app

# install deps first (better cache)
COPY package*.json ./
RUN npm ci

# copy source and build
COPY . .
RUN npm run build


# --- runtime stage ---
FROM nginx:1.27-alpine

# remove default nginx static
RUN rm -rf /usr/share/nginx/html/*

# copy built files
COPY --from=build /app/dist /usr/share/nginx/html

# nginx config for SPA (react-router)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
