# PassOP - Full Stack Password Manager (MERN)

PassOP is a sleek, modern, and fully responsive password manager that allows you to store, edit, delete, and copy passwords for various websites. This version features a complete MERN stack architecture, persisting your credentials securely in a MongoDB database through an Express backend.

## 🚀 Features

- **Store Credentials:** Save website URLs, usernames, and passwords.
- **Copy to Clipboard:** One-click copying for website URLs, usernames, and passwords via animated icons.
- **Visibility Toggle:** Toggle password visibility using the eye/eyecross icon helper.
- **Edit & Delete:** Full CRUD operations synced directly with a backend database.
- **Fully Responsive UI:** Optimized layout featuring a custom grid form and desktop table view, which collapses into a beautiful card-based layout on mobile screens.
- **Tailwind CSS v4 Integration:** Built with modern CSS utilities and variables.

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lordicon (animated icons)
- **Notifications:** React-Toastify
- **Utilities:** UUID (for generating unique entry identifiers)

### Backend
- **Server Environment:** Node.js + Express
- **Database:** MongoDB (via native driver connection)
- **Security & Config:** Dotenv, CORS, Body-Parser

---

## 📦 Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone <your-repository-url>
   cd passop.mongoose
   ```

2. **Frontend Configuration:**
   - Create a `.env` file in the root `passop.mongoose` directory:
     ```env
     VITE_BACKEND_URL=http://localhost:3000
     ```
   - Install dependencies and start the React app:
     ```bash
     npm install
     npm run dev
     ```

3. **Backend Configuration:**
   - Navigate to the backend directory:
     ```bash
     cd backend
     ```
   - Create a `.env` file in the `backend` directory:
     ```env
     PORT=3000
     MONGO_URI=mongodb://localhost:27017/passop
     ```
   - Install backend dependencies and start the server:
     ```bash
     npm install
     npm run start
     ```

---

## 🔒 Security Note

This project is built for educational purposes and stores credentials in **plaintext**. In production-grade password managers, passwords should be encrypted client-side using symmetric encryption (like AES-256) derived from a strong Master Password (Zero-Knowledge Architecture) before being sent to the database.

## 👏 Credits & Inspiration

Special thanks to **[CodeWithHarry](https://www.youtube.com/@CodeWithHarry)** for the awesome tutorial and guidance that helped shape this project!

## ⭐ Support & Feedback

If you find this project helpful or interesting, please consider:
- **Starring** the repository on GitHub to show your support!
- Opening an **Issue** if you encounter any bugs, database errors, or have feature requests.
- Leaving your **Feedback** to help improve this project.
