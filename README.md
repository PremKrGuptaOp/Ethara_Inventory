# Inventory & Order Management System

A full-stack, containerized inventory and order management application built with React, Flask, and PostgreSQL.

## Features

- 📦 **Product Management**: CRUD with unique SKU validation
- 👥 **Customer Management**: CRUD with unique email validation
- 📋 **Order Management**: Create orders with auto inventory reduction
- 📊 **Dashboard**: Real-time statistics and low-stock alerts
- 🐳 **Fully Containerized**: Docker and Docker Compose for deployment
- 🌐 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- **Flask**: Python web framework
- **SQLAlchemy**: ORM for database operations
- **Marshmallow**: Data validation & serialization
- **PostgreSQL**: Relational database
- **Gunicorn**: WSGI production server

### Frontend
- **React**: JavaScript library for UI
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing

### Infrastructure
- **Docker**: Containerization
- **Docker Compose**: Service orchestration
- **Nginx**: Web server for frontend

## Quick Start

### Prerequisites
- Docker and Docker Compose installed
- OR Python 3.11+ and Node.js 18+ for local development

### Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd inventory-system
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Start all services:
```bash
docker-compose up -d
```

4. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Database: postgres://localhost:5432

### Local Development

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

# Configure database connection in .env
# DATABASE_URL=postgresql://user:password@localhost:5432/inventory_db

# Start Flask server
python main.py  # Runs on http://localhost:8000
```

#### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm start  # Runs on http://localhost:3000
```

## API Endpoints

### Products (5)
- `POST /api/products` - Create product
- `GET /api/products` - Retrieve all products
- `GET /api/products/{id}` - Retrieve specific product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Customers (4)
- `POST /api/customers` - Create customer
- `GET /api/customers` - Retrieve all customers
- `GET /api/customers/{id}` - Retrieve specific customer
- `DELETE /api/customers/{id}` - Delete customer

### Orders (4)
- `POST /api/orders` - Create order (auto inventory reduction)
- `GET /api/orders` - Retrieve all orders
- `GET /api/orders/{id}` - Retrieve order details
- `DELETE /api/orders/{id}` - Cancel order (stock restoration)

## Business Logic

- ✅ **Product SKU**: Must be unique
- ✅ **Customer Email**: Must be unique
- ✅ **Inventory Checks**: Orders cannot exceed available stock
- ✅ **Auto Stock Reduction**: Stock reduced when order created
- ✅ **Auto Total Calculation**: Order total calculated by backend
- ✅ **Stock Restoration**: Stock restored when order cancelled
- ✅ **Error Handling**: Proper HTTP status codes and validation
- ✅ **Timestamps**: Auto-managed created_at and updated_at

## Project Structure

```
inventory-system/
├── backend/
│   ├── main.py                  # Flask app entry point
│   ├── models.py                # SQLAlchemy models
│   ├── schemas.py               # Marshmallow schemas
│   ├── database.py              # Database config
│   ├── routes/
│   │   ├── products.py          # Product endpoints
│   │   ├── customers.py         # Customer endpoints
│   │   └── orders.py            # Order endpoints
│   ├── requirements.txt          # Python dependencies
│   ├── Dockerfile               # Production image
│   ├── .dockerignore            # Docker build ignore
│   ├── .gitignore               # Git ignore
│   └── .env.example             # Environment template

├── frontend/
│   ├── src/
│   │   ├── App.js               # Root component
│   │   ├── index.js             # React entry
│   │   ├── pages/
│   │   │   ├── Dashboard.js     # Stats page
│   │   │   ├── Products.js      # Products CRUD
│   │   │   ├── Customers.js     # Customers CRUD
│   │   │   └── Orders.js        # Orders CRUD
│   │   ├── components/
│   │   │   └── Navbar.js        # Navigation
│   │   └── api/
│   │       └── client.js        # Axios client
│   ├── public/
│   │   └── index.html           # Main HTML
│   ├── package.json             # Dependencies
│   ├── Dockerfile               # Multi-stage build
│   ├── nginx.conf               # Nginx config
│   ├── .dockerignore            # Docker build ignore
│   ├── .gitignore               # Git ignore
│   └── .env.example             # Environment template

├── docker-compose.yml           # Service orchestration
├── .env.example                 # Environment template
├── .gitignore                   # Global git ignore
└── README.md                    # This file
```

## Deployment

### Backend → Render
1. Push code to GitHub
2. Create Web Service on Render
3. Set `DATABASE_URL` environment variable
4. Deploy with Docker

### Frontend → Vercel
1. Push code to GitHub  
2. Import project in Vercel
3. Set `REACT_APP_API_BASE_URL` environment variable
4. Auto-deploy

## Database Schema

### Products
- id, name, sku (unique), price, quantity, description, created_at, updated_at

### Customers
- id, name, email (unique), phone, address, created_at, updated_at

### Orders
- id, customer_id (FK), total_amount, status, created_at, updated_at

### OrderItems
- id, order_id (FK), product_id (FK), quantity, unit_price

## Contributing

1. Create a feature branch
2. Commit your changes  
3. Push to the branch
4. Create a Pull Request

## License

MIT
# Ethara_Inventory
