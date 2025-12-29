# 🌐 BitTree — Linktree Clone

BitTree is a modern **Link-in-Bio web application** inspired by Linktree, built using **Next.js**.  
It allows users to create a personalized page where they can share multiple links using a single handle.

The project focuses on **clean UI, controlled form handling, and proper client–server separation**.

---

## 🚀 Features

- 🔗 Add multiple custom links dynamically
- ✏️ Editable handle, profile image URL, and description
- ➕ Add unlimited links with real-time form updates
- ✅ Input validation & disabled submit until required fields are filled
- 🔔 Toast notifications for success and error states
- 🌍 Query-based handle support (`?handle=username`)
- 📱 Fully responsive layout
- ⚡ Built with Next.js App Router (latest architecture)

---

## 🛠 Tech Stack

### Frontend
- **Next.js**
- **React**
- **Tailwind CSS**
- **Next/Image**
- **React Toastify**

### Backend
- **Next.js API Routes**
- **JSON-based API communication**

---
## Previews 📸
<img src="./previews/Landingpage.jpg">
<img src="./previews/generatepage.jpg">
<img src="./previews/linktree landing page.jpg">

---


## 📂 Project Structure
app/

├─ page.js # Main Linktree creation page

├─ layout.js # Root layout

├─ api/

│ └─ add/route.js # API to save Linktree data

components/

└─ Navbar.js # Client-side Navbar

public/

└─ assets & images


---

## 🧠 Key Learnings

- Correct usage of **controlled components** in React
- Handling **dynamic form fields** with immutable state updates
- Understanding **Server vs Client Components** in Next.js
- Proper use of `useSearchParams`, `usePathname`, and routing APIs
- Avoiding common React pitfalls (state mutation, null inputs, hook misuse)

---

## ⚙️ Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/aakashaygonde/linktree-clone.git
```
2. **Install dependencies**
```
npm install
```

3. **Run the development server**
```
npm run dev
```
4. **Open in browser:**
```
http://localhost:3000
```
## 📌 Future Improvements
- 🔐 Authentication & user accounts
- 🖼 Profile image upload instead of URL
- 🔄 Edit / delete existing links
- 🌍 Public profile page per handle
- 📊 Analytics for link clicks

## 👨‍💻 Author

Built with focus on real-world React & Next.js practices.

If you liked this project:

⭐ Star the repo

🍴 Fork it

🛠 Build on top of it
