# API - rivierenathan

API Node/Express TypeScript pour centraliser plusieurs endpoints (CV, burger, etc.) sur `api.rivierenathan.fr`.

## Quick start

1. Installer les deps

```bash
npm install
```

2. Creer l'environnement

```bash
cp .env.example .env
```

3. Lancer en dev

```bash
npm run dev
```

4. Build production

```bash
npm run build
npm start
```

## Endpoints disponibles

- `GET /cv-api/health`
- `POST /cv-api/v1/contact/:entryKey`

Exemple:

- `POST /cv-api/v1/contact/cv`
- `POST /cv-api/v1/contact/burger`

## Namespace API (anti-conflit)

- `API_BASE_PATH` permet de fixer un prefixe de routes pour ce service (defaut: `/cv-api`).
- Exemple de cohabitation sur `api.rivierenathan.fr`:
	- Movies: `/movies-api/*`
	- CV contact: `/cv-api/*`

## Multi-entrees / multi-sous-domaines

- `CONTACT_TARGETS` mappe chaque `entryKey` vers une destination email.
- `ALLOWED_ORIGIN_REGEX` permet d'autoriser des sous-domaines (`*.rivierenathan.fr`).

## Documentation de deploiement

Voir `DEPLOYMENT.md`.
