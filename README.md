# 🛒 GroceryList AI

An AI-assisted grocery list application that suggests items based on your current list. Built with a React frontend and a Node.js backend using the OpenAI API.

# ✨ Features

Add and remove grocery items

Automatically get AI-generated item suggestions

Clean and responsive UI

Secure backend — API key stored safely in a .env file

Full-stack folder structure (frontend + backend)

# 🧠 How It Works

You enter your grocery items in the frontend

Frontend sends your list to the backend

Backend calls the OpenAI API to analyze your items

AI returns suggestions (commonly paired or related items)

Suggestions display instantly in the UI


# 🗂 Project Structure

GroceryListAI/
 ├── frontend/      # React interface
 ├── backend/       # Node.js + Express API
 └── .gitignore     # Hides .env & node_modules

# 🚀 Running the App Locally
git clone https://github.com/spiderpilo/grocerylist-ai.git
cd grocerylist-ai

Start the Backend
cd backend
npm install
npm start

Create a .env file inside backend/:
OPENAI_API_KEY=your-key-here
