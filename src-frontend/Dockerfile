FROM nginx:1.27-alpine
COPY index.html /usr/share/nginx/html/index.html

# הגדרת הפנייה מ /api ל־backend
RUN printf '\
server {\n\
  listen 80;\n\
  location / { root /usr/share/nginx/html; index index.html; try_files $uri /index.html; }\n\
  location /api/ { proxy_pass http://backend:8080/; }\n\
}\n' > /etc/nginx/conf.d/default.conf
