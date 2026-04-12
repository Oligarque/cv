# DEPLOYMENT - API.rivierenathan.fr

Ce guide explique le deploiement de l'API centralisee qui gere plusieurs entrees (`cv`, `burger`, etc.) et plusieurs sous-domaines frontend.

## 1) Prerequis VPS

- Linux (Ubuntu 22.04+ recommande)
- Node.js 20+
- Nginx
- DNS pointe vers le VPS:
  - `api.rivierenathan.fr`
- Certificat TLS (Let's Encrypt)

## 2) Installation application

```bash
cd /var/www
sudo git clone <repo-api> rivierenathan-api
cd rivierenathan-api
npm install
cp .env.example .env
```

Completer `.env` avec les valeurs SMTP et CORS.

## 3) Configuration multi-entrees

`CONTACT_TARGETS` permet de router chaque entree vers un destinataire:

```env
CONTACT_TARGETS=cv:contact@rivierenathan.fr,burger:sales@rivierenathan.fr,android:mobile@rivierenathan.fr
```

Le frontend appelle alors:

- `/cv-api/v1/contact/cv`
- `/cv-api/v1/contact/burger`
- `/cv-api/v1/contact/android`

## 4) Configuration multi-sous-domaines (CORS)

Exemple pour autoriser le domaine principal + tous les sous-domaines:

```env
ALLOWED_ORIGINS=https://rivierenathan.fr,http://localhost:5173
ALLOWED_ORIGIN_REGEX=^https://([a-z0-9-]+\\.)?rivierenathan\\.fr$
```

## 5) Build + lancement

```bash
npm run build
npm start
```

Pour la production, utiliser `systemd`.

## 6) Service systemd

`/etc/systemd/system/rivierenathan-api.service`

```ini
[Unit]
Description=Rivierenathan API
After=network.target

[Service]
Type=simple
WorkingDirectory=/var/www/rivierenathan-api
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=5
Environment=NODE_ENV=production
User=www-data
Group=www-data

[Install]
WantedBy=multi-user.target
```

Puis:

```bash
sudo systemctl daemon-reload
sudo systemctl enable rivierenathan-api
sudo systemctl start rivierenathan-api
sudo systemctl status rivierenathan-api
```

## 7) Reverse proxy Nginx

`/etc/nginx/sites-available/api.rivierenathan.fr`

```nginx
server {
    listen 80;
    server_name api.rivierenathan.fr;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Activer:

```bash
sudo ln -s /etc/nginx/sites-available/api.rivierenathan.fr /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

Puis TLS:

```bash
sudo certbot --nginx -d api.rivierenathan.fr
```

## 8) Verifications

Healthcheck:

```bash
curl https://api.rivierenathan.fr/cv-api/health
```

Contact (exemple):

```bash
curl -X POST https://api.rivierenathan.fr/cv-api/v1/contact/cv \
  -H "Content-Type: application/json" \
  -d '{
    "firstname":"Nathan",
    "name":"Riviere",
    "email":"nathan@example.com",
    "message":"Bonjour"
  }'
```

## 9) Brancher le frontend React

Dans le frontend:

```env
VITE_API_BASE_URL=https://api.rivierenathan.fr
VITE_CONTACT_ENDPOINT_PATH=/cv-api/v1/contact/cv
```

Pour un autre formulaire (ex: burger):

```env
VITE_CONTACT_ENDPOINT_PATH=/cv-api/v1/contact/burger
```

## 10) Recommandations securite

- Ajouter un rate limiter global + par IP
- Journaliser `requestId` et erreurs SMTP
- Restreindre CORS aux domaines necessaires
- Activer fail2ban et firewall VPS
