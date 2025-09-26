FROM node:14 as build

WORKDIR /app
COPY package*.json .npmrc ./
RUN npm install
COPY . .
RUN npm run build
# Debug: List contents to see what was created
RUN ls -la /app/
RUN ls -la /app/dist/ || echo "dist directory not found"

FROM nginx:alpine
# Change this line to use dist instead of build
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]