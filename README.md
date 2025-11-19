# 📱 Hero Apps Explorer – A Modern App Store UI

## 📜 **Overview**

Hero Apps Explorer is a modern, fully responsive web application designed to simulate a real App Store environment.

Users can browse apps, perform **live search**, view detailed analytics, **install/uninstall apps** using `localStorage`, and visualize rating statistics using **Recharts** — all based on a professional Figma design.

This project focuses on **clean UI**, **smooth routing**, **interactive UX**, and **production-ready deployment**.

---

## 🚀 **Live Demo & Source Code**

| Type | Link |
| :--- | :--- |
| **Live URL** | [https://whimsical-puppy-5512d0.netlify.app/](https://whimsical-puppy-5512d0.netlify.app/) |
| **GitHub Repository** | [https://github.com/Hlamong55/hero-apps-assignment](https://github.com/Hlamong55/hero-apps-assignment) |

---

## ✨ **Key Features**

### 🔧 **Core UI & Layout**
* **Fully responsive** design.
* Custom header & footer.
* Active route indicator.
* “Contribution” button linking to GitHub.
* JSON dataset with **12–20 detailed app objects**.

### 🏠 **Home Page**
* Clean hero banner with two CTA buttons.
* Stats section.
* Top Apps (8 apps) with a **“Show All”** navigation link.

### 📱 **All Apps Page**
* **Real-time, case-insensitive search**.
* Displays total number of apps.
* **“No App Found”** message for zero results.
* Each app card displays image, title, downloads, and rating.

### 📊 **App Details Page**
* Full app preview & description.
* **Install button** with disabled **“Installed”** state.
* Success toast notification upon action.
* Review and rating information.
* **Recharts visualization** (Bar Chart) for rating statistics.
* Error message for invalid app ID.

### ⚠️ **Error Page**
* Custom **404 page**.
* Reload-safe routing after deployment.

### 🧩 **LocalStorage Features (Challenge Part)**

#### 📥 **Installation System**
* Installs selected apps into `localStorage`.
* Prevents duplicate installations.
* Install button dynamically changes to **“Installed”**.
* Success toast notification.

#### 📤 **Uninstallation**
* Dedicated **My Installation** page.
* Functionality to remove app from `localStorage` and update the UI.
* Uninstall toast notification.

#### ↕ **Sorting & Loading**
* Sorting functionality by **Downloads (High → Low / Low → High)**.
* Loading animation during page navigation.
* Loading animation during search operations.

---

## 🛠 **Tech Stack**

| Category | Technology |
| :--- | :--- |
| **Frontend** | React + Vite |
| **Routing** | React Router |
| **Charts** | Recharts |
| **Styling** | CSS / Tailwind |
| **State Management** | `useState`, `useEffect` |
| **Storage** | LocalStorage API |
| **Deployment** | Vercel / Netlify / Cloudflare |

---

## ⚙️ **Installation & Setup**

```bash
# Clone the project
git clone [https://github.com/Hlamong55/hero-apps-assignment.git](https://github.com/Hlamong55/hero-apps-assignment.git)

# Enter project directory
cd hero-apps-assignment

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

------

## 🖼 Screenshots
Add UI screenshots here (Home / Apps / Details / Install Page).


## 👨‍💻 Author

| Name | Role |
| :--- | :--- |
| **Hlamong sing Marma** | Developer |

* **GitHub Profile:** (https://github.com/Hlamong55)
* **Portfolio:** [Add your link]

