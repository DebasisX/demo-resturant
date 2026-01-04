# Luxe Restaurant Website

A full-stack restaurant ordering website built with Flask (backend), React with Tailwind CSS (frontend), and MongoDB (database).

## Features

- Browse menu with food images and nutritional info
- Interactive menu items with hover effects and details modal
- Add items to cart and place orders
- Set delivery location with Google Maps link
- Schedule delivery
- Contact information collection
- Check order status
- Professional and modern UI with animations

## Prerequisites

- Python 3.8+
- Node.js 14+
- MongoDB (local installation)

## Setup

### Backend

1. Navigate to the `backend` directory
2. Install dependencies: `pip install -r requirements.txt`
3. Ensure MongoDB is running locally on default port (27017)
4. Run the server: `python app.py`

### Frontend

1. Navigate to the `frontend` directory
2. Install dependencies: `npm install`
3. Start the development server: `npm start`

## Usage

- Open the frontend at `http://localhost:3000`
- Backend API runs at `http://localhost:5000`

## Notes

- Images are sourced from Unsplash
- Order statuses can be updated via the backend API
- Google Maps links open in new tab for location viewing