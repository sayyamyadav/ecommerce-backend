# Ecommerce Backend

Express API for ECS deployment practice.

## Endpoints

- `GET /health`
- `GET /api/products`
- `POST /api/orders`

## Local Run

```bash
npm install
cp .env.example .env
npm run dev
```

## Docker Run

```bash
docker build -t ecommerce-backend .
docker run --rm -p 3000:3000 --env-file .env ecommerce-backend
```

## ECS Notes

- Build and push this image to ECR.
- Run it as an ECS service behind an internal or public Application Load Balancer.
- Configure database environment variables from ECS task environment or Secrets Manager.
- Health check path: `/health`.
