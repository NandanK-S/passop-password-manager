# PassOP - Client-Side Password Manager

PassOP is a sleek, modern, and fully responsive password manager that allows you to store, edit, delete, and copy passwords for various websites. This version runs completely client-side and stores your credentials securely in your browser's local storage.

## 🚀 Features

- **Store Credentials:** Save website URLs, usernames, and passwords.
- **Copy to Clipboard:** One-click copying for website URLs, usernames, and passwords via animated icons.
- **Visibility Toggle:** Toggle password visibility using the eye/eyecross icon helper.
- **Edit & Delete:** Full CRUD operations on your saved credentials.
- **Fully Responsive UI:** Optimized layout featuring a custom grid form and desktop table view, which collapses into a beautiful card-based layout on mobile screens.
- **Tailwind CSS v4 Integration:** Built with modern CSS utilities and variables.

## 🛠️ Tech Stack

- **Frontend Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lordicon (animated icons)
- **Notifications:** React-Toastify
- **Utilities:** UUID (for generating unique entry identifiers)

## 📦 Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone <your-repository-url>
   cd passop
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```

4. **Build for Production:**
   ```bash
   npm run build
   ```

## 🔒 Security Note

This version stores data in `localStorage` in **plaintext**. While convenient for local development, learning, and testing, it is **not recommended** for storing sensitive production passwords as local storage is vulnerable to XSS attacks and physical device compromise.

## 👏 Credits & Inspiration

Special thanks to **[CodeWithHarry](https://www.youtube.com/@CodeWithHarry)** for the awesome tutorial and guidance that helped shape this project!

## ⭐ Support & Feedback

If you find this project helpful or interesting, please consider:
- **Starring** the repository on GitHub to show your support!
- Opening an **Issue** if you encounter any bugs, errors, or have feature requests.
- Leaving your **Feedback** to help improve this project.
