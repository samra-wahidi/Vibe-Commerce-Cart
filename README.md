# 🛍️ Vibe Commerce - Full Stack E-Commerce Cart

A modern, full-stack e-commerce shopping cart application built with React, Node.js, Express, and MongoDB. Features product browsing, cart management, and a complete checkout flow with mock payment processing.

*Detailed order receipt with all purchase information*

## 🚀 Features
Screeenshots
![Cart](image.png)
![Products](<Screenshot 2025-11-07 182253.png>)
### Frontend
- ✅ Responsive product grid with modern UI
- ✅ Add to cart with instant feedback
- ✅ Slide-in cart sidebar
- ✅ Real-time quantity management
- ✅ Remove items from cart
- ✅ Form validation on checkout
- ✅ Order confirmation receipt
- ✅ Toast notifications
- ✅ Loading states and error handling
- ✅ Mobile-responsive design

### Backend
- ✅ RESTful API architecture
- ✅ MongoDB database integration
- ✅ Product management endpoints
- ✅ Shopping cart CRUD operations
- ✅ Mock checkout with receipt generation
- ✅ Stock management
- ✅ Error handling middleware
- ✅ Data validation
- ✅ CORS enabled

## 🛠️ Tech Stack

### Frontend
- **React** 18 - UI framework
- **Axios** - HTTP client
- **CSS3** - Custom styling with gradients and animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **dotenv** - Environment configuration
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
vibe-commerce-cart/
├── backend/                  # Node.js + Express API
│   ├── config/              # Database configuration
│   ├── controllers/         # Business logic
│   ├── models/              # Database schemas
│   ├── routes/              # API endpoints
│   ├── middleware/          # Custom middleware
│   ├── utils/               # Helper functions
│   ├── .env                 # Environment variables
│   ├── server.js            # Entry point
│   └── package.json
│
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   ├── App.js          # Main component
│   │   └── App.css         # Styles
│   ├── public/
│   └── package.json
│
├── screenshots/             # Application screenshots
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ installed
- MongoDB Atlas account (free tier)
- Git installed
- Code editor (VS Code recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd vibe-commerce-cart
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

   Create `.env` file:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   NODE_ENV=development
   ```

   Seed database:
   ```bash
   npm run seed
   ```

   Start backend server:
   ```bash
   npm run dev
   ```

3. **Setup Frontend** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get single product |
| GET | `/cart` | Get cart items |
| POST | `/cart` | Add item to cart |
| PUT | `/cart/:id` | Update cart item quantity |
| DELETE | `/cart/:id` | Remove item from cart |
| DELETE | `/cart` | Clear entire cart |
| POST | `/checkout` | Process checkout |

### Sample API Calls

**Get Products:**
```bash
cu
```

### Product Management
- **10 Mock Products** seeded in database
- Categories: Electronics, Clothing, Sports, Home
- Real-time stock tracking
- Image fallback for broken URLs

### Shopping Cart
- **Persistent Storage** - Cart saved in MongoDB
- **Real-time Updates** - Instant quantity changes
- **Stock Validation** - Prevents over-ordering
- **Auto-calculation** - Subtotals and totals

###
## 🧪 Testing

### Manual Testing Checklist

**Products:**
- [ ] Products load on page load
- [ ] All 10 products display correctly
- [ ] Images load properly
- [ ] Stock count shows accurately
- [ ] Out of stock products show badge

**Cart Operations:**
- [ ] Add to cart creates notification
- [ ] Cart count updates in header
- [ ] Cart sidebar opens smoothly
- [ ] Items display with correct info
- [ ] Quantity increase works
- [ ] Quantity decrease works
- [ ] Cannot decrease below 1
- [ ] Cannot increase beyond stock
- [ ] Remove item works
- [ ] Total calculates correctly

**Checkout:**
- [ ] Checkout button opens form
- [ ] Form validation works
- [ ] Empty fields show errors
- [ ] Invalid email shows error
- [ ] Successful order shows receipt
- [ ] Receipt shows correct totals
- [ ] Cart clears after checkout

**Responsive Design:**
- [ ] Works on desktop (1920x1080)
- [ ] Works on tablet (768px)
- [ ] Works on mobile (375px)
- [ ] Cart is full-width on mobile

## 📱 Responsive Design

The application is fully responsive:

- **Desktop (1200px+):** 4-column product grid
- **Tablet (768px-1199px):** 2-3 column grid
- **Mobile (<768px):** Single column, full-width cart

- No real payment processing (mock only)

**Note:** This is a demo application. For production:
- Add user authentication
- Implement real payment gateway
- Add rate limiting
- Use HTTPS
- Implement proper session management

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check MongoDB connection string in .env
# Ensure MongoDB Atlas cluster is active
# Check if port 5000 is available
```
```

## 📝 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb+srv://...
PORT=5000
NODE_ENV=development
```

### Frontend
API URL is hardcoded in `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

## 🚀 Deployment

### Backend Deployment (Render/Heroku)
1. Push code to GitHub
2. Connect repository to platform
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Run `npm run build`
2. Deploy build folder
3. Update API_URL to production backend URL

## 📦 Bonus Features Implemented

✅ **MongoDB Persistence** - All data stored in database  
✅ **Error Handling** - Comprehensive error messages  
✅ **Stock Management** - Real-time inventory tracking  
✅ **Responsive Design** - Mobile-first approach  
✅ **Loading States** - Spinners and disabled states  
✅ **Form Validation** - Client-side validation  
✅ **Toast Notifications** - User feedback system  
✅ **Receipt Generation** - Detailed order confirmation  

## 🎓 Learning Outcomes

This project demonstrates:
- Full-stack application architecture
- RESTful API design
- Database modeling with MongoDB
- React state management
- Async/await patterns
- Error handling best practices
- Responsive web design
- Git version control


This project is created for educational purposes as part of a coding assignment for Vibe Commerce internship screening.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/samra-wahidi)
- Email: samrawahidi8705@gmail.com
- 

## Acknowledgments

- **Vibe Commerce** - For the internship opportunity
- **MongoDB Atlas** - Free database hosting
- **Unsplash** - Product images
- **React** - Amazing UI library
- **Express** - Robust backend framework
