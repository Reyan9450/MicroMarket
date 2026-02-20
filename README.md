# Micro Marketplace

A full-stack e-commerce marketplace application built with React, Node.js, Express, and MongoDB.

## 🌐 Live Demo

**Frontend (Web)**: [https://micro-market-git-main-reyan-singhs-projects-6255d243.vercel.app/](https://micro-market-git-main-reyan-singhs-projects-6255d243.vercel.app/)  
**Backend API**: [https://micromarket.onrender.com](https://micromarket.onrender.com)  
**Mobile App**: [Expo Preview Link](https://expo.dev/preview/update?message=Initial+mobile+deployment&updateRuntimeVersion=1.0.0&createdAt=2026-02-19T23%3A51%3A37.907Z&slug=exp&projectId=f0225dda-44f8-40a0-9cde-ab77739b660d&group=92e0774b-ba98-4122-8965-96df5ba51ef8)

### 📱 Testing Mobile App
S
1. Download **Expo Go** app from Play Store or App Store
2. Scan the QR code from the [Expo Preview Link](https://expo.dev/preview/update?message=Initial+mobile+deployment&updateRuntimeVersion=1.0.0&createdAt=2026-02-19T23%3A51%3A37.907Z&slug=exp&projectId=f0225dda-44f8-40a0-9cde-ab77739b660d&group=92e0774b-ba98-4122-8965-96df5ba51ef8)
3. The app will load directly on your device  


## 📋 Test Credentials

Use these credentials to test the application:

- **Email**: `test2@gmail.com`
- **Password**: `123456`




## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (React + Vite)                   │
│  - React Router for navigation                              │
│  - Context API for state management                         │
│  - Axios for API calls                                      │
│  - Tailwind CSS for styling                                 │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTPS/REST API
                     │
┌────────────────────▼────────────────────────────────────────┐
│                  SERVER (Node.js + Express)                 │
│  - JWT Authentication                                       │
│  - RESTful API endpoints                                    │
│  - Middleware (Auth, Error handling)                        │
│  - bcrypt for password hashing                              │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ Mongoose ODM
                     │
┌────────────────────▼────────────────────────────────────────┐
│                   DATABASE (MongoDB Atlas)                  │
│  - Users Collection                                         │
│  - Products Collection                                      │
│  - Favorites (embedded in User)                             │
└─────────────────────────────────────────────────────────────┘
```

## ✨ Features

- 🔐 User Authentication (Register/Login with JWT)
- 🛍️ Product Browsing with Search & Pagination
- ❤️ Favorites System
- 🔒 Protected Routes
- 📱 Responsive Design
- 🎨 Modern UI with Tailwind CSS

## 🚀 Tech Stack

### Frontend (Web)
- React 18
- Vite
- React Router DOM
- Axios
- Tailwind CSS
- Context API

### Mobile App
- React Native
- Expo
- Expo Router
- React Native components

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

## 📁 Project Structure

```
marketPlace/
├── server/                 # Backend
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Auth & error middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Helper functions
│   │   ├── app.js         # Express app setup
│   │   └── seed.js        # Database seeding script
│   ├── server.js          # Entry point
│   ├── .env               # Environment variables
│   └── package.json
│
├── web/                   # Frontend (Web)
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Context providers
│   │   ├── hooks/         # Custom hooks
│   │   ├── routes/        # Route configuration
│   │   ├── services/      # API service layer
│   │   ├── utils/         # Helper functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── .env               # Environment variables
│   └── package.json
│
└── mobile/                # Mobile App (React Native)
    ├── app/               # Expo Router pages
    ├── components/        # React Native components
    ├── constants/         # App constants
    ├── hooks/             # Custom hooks
    ├── app.json           # Expo configuration
    └── package.json
```

## 🛠️ Local Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

4. Seed the database with sample data:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to web directory:
```bash
cd web
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### Mobile App Setup

1. Navigate to mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start Expo development server:
```bash
npx expo start
```

4. Scan QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app (will open in Expo Go)

Mobile app will connect to the same backend API.

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |

### Products
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/products` | Get all products (with search & pagination) | No |
| GET | `/products/:id` | Get product by ID | No |
| POST | `/products` | Create new product | Yes |
| PUT | `/products/:id` | Update product | Yes |
| DELETE | `/products/:id` | Delete product | Yes |

### Favorites
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/favorites/:productId` | Add product to favorites | Yes |
| DELETE | `/favorites/:productId` | Remove product from favorites | Yes |

## 📝 API Request Examples

### Register User
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

### Login User
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "user@test.com",
  "password": "123456"
}
```

### Get Products with Search & Pagination
```bash
GET /products?search=phone&page=1&limit=6
```

### Add to Favorites (Protected)
```bash
POST /favorites/:productId
Authorization: Bearer <your_jwt_token>
```

## 🌱 Seeding Database

The seed script creates:
- 100 sample products with varied categories
- 2 test users

Run the seed script:
```bash
cd server
npm run seed
```

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key_here
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
```

For production, update `VITE_API_URL` to your deployed backend URL.

## 🚢 Deployment

### Backend (Render)
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect your repository
4. Add environment variables
5. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Import project to Vercel
3. Add environment variable: `VITE_API_URL=https://your-backend-url.com`
4. Deploy

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- jsonwebtoken - JWT authentication
- bcryptjs - Password hashing
- cors - Cross-origin resource sharing
- dotenv - Environment variables

### Frontend
- react - UI library
- react-router-dom - Routing
- axios - HTTP client
- tailwindcss - CSS framework

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for learning and demonstration purposes.

![alt text](image.png)
