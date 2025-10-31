A simple, elegant **React** project that allows users to **view, add, edit, and delete** list items.  

---

## 🚀 Features

- 📝 **Create, Edit, and Delete** list items
- ⏰ **Auto-generated timestamps** for new items
- 🪶 **Modal-based form** for creating and editing items
- 💾 **State management** using React Hooks
- 🎨 **Styled with TailwindCSS**
- ✅ **Basic form validation**
- ⚡ **Responsive and user-friendly UI**

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── ItemList.tsx         # Renders list of items
│   ├── ItemCard.tsx         # Displays individual item
│   ├── ModalForm.tsx        # Handles Create/Edit modal
│
├── hooks/
│   └── useItems.ts          # Custom hook for managing list state
│
├── types/
│   └── item.ts              # TypeScript type definitions
│
├── styles/
│   └── global.css           # Tailwind base styles and utilities
│
├── App.tsx                  # Root component
├── main.tsx                 # Entry point
└── index.html               # HTML entry file
```

---

## 🧠 Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | [React](https://react.dev/) |
| Language | [JavaScript] |
| Styling | [TailwindCSS](https://tailwindcss.com/) |
| Build Tool | [Vite](https://vitejs.dev/) |

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/zmndz/react-list-manager.git
cd react-list-manager
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```

Then open your browser and navigate to:
```
http://localhost:3000/
```

---

## 🧩 Usage

1. Click **Create Item** to open the modal.
2. Fill in the **Title** and **Subtitle**, then click **Create**.
3. Use **Edit** to modify any item.
4. Use **Delete** to remove items.
5. The **Date Created** field auto-generates when the item is added.

---

## 🧰 Available Scripts

| Command | Description |
|----------|-------------|
| `npm run dev` | Starts the app in development mode |
| `npm run build` | Builds the app for production |
| `npm run preview` | Serves the built app locally |
| `npm run lint` | Runs lint checks (if configured) |

---

## 💡 Bonus Enhancements

- Added confirmation dialog before deleting items  
- Modal includes basic validation (Title is required)  
- Smooth fade-in/fade-out transitions for modal  
- Data persists in session using local state (localStorage)

---

## 👨‍💻 Author

**Zahir Dezhbord**  
Frontend Developer — SavvyTech Assignment  

---

## 🪪 License

This project is licensed under the **MIT License** — feel free to use and modify.
