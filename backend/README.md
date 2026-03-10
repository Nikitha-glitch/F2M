# Farm2Market Backend

Quick start:

1. Open a terminal and change to the backend folder:

```
cd backend
```

2. Install dependencies:

```
npm install
```

3. Create a `.env` file (copy `.env.example`) and set `MONGODB_URI` and `JWT_SECRET`.

4. Run in development mode:

```
npm run dev
```

API endpoints:
- `POST /api/auth/signup` -> body: { name, contact, password, role }
- `POST /api/auth/login` -> body: { contact, password }
- `GET /api/products` -> list all products
- `POST /api/products` -> create products (body: { farmerName, farmerContact, products: [{name,category,qty,price}] })

Notes:
- This is a minimal starter implementation. For production, secure JWT secrets, enable HTTPS, add validation and rate limiting, and enable proper auth on product creation.