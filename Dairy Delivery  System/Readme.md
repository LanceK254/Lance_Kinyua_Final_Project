Dairy Milk Delivery System
A MERN stack application connecting dairy farmers and customers for milk delivery.
Setup Instructions
Backend

Navigate to backend/
Install dependencies: npm install
Create a .env file with:MONGO_URI=mongodb://localhost:27017/dairy_delivery
JWT_SECRET=your_jwt_secret
MPESA_CONSUMER_KEY=your_mpesa_consumer_key
MPESA_CONSUMER_SECRET=your_mpesa_consumer_secret
MPESA_SHORTCODE=your_mpesa_shortcode
MPESA_PASSKEY=your_mpesa_passkey


Start MongoDB locally
Run: npm start

Frontend

Navigate to frontend/
Install dependencies: npm install
Run: npm start

M-Pesa Integration

Register with Safaricom Daraja API for credentials
Update mpesa.js with actual API calls and credentials
Configure callback URL for payment processing

Features

User registration/login (customer/farmer)
Farmers can list milk products
Customers can order milk with quantity and delivery time
M-Pesa payment integration (placeholder)
Home delivery option with address input
