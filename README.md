# Pages & Co. - Bookshop Web Application

This project is submitted as the technical test for the **Frontend Developer Intern** position at **EZ Games**. It is a fully responsive frontend web application built to pixel-perfectly replicate the provided design mockup.

## 🚀 Features Implemented

- **Semantic HTML & Reusable Components:** The project is built using React to break down the UI into logical, reusable components (Navbar, BookCard, Footer, Modal, etc.).
- **Pure CSS Layouts:** Used native CSS Flexbox and CSS Grid for layout structures without relying on heavy UI frameworks like Tailwind or Bootstrap.
- **Responsive Design:** Ensures a seamless experience across Desktop, Tablet, and Mobile devices using CSS Media Queries.
- **Client-Side Routing:** Implemented `react-router-dom` for smooth, page-reload-free navigation between Home, Books List, Book Details, and Bag pages.
- **Interactive JavaScript:** 
  - Dynamic carousel (Marquee) that pauses on hover.
  - Hover 3D floating effects for book cards.
  - Dynamic cart (Bag) state handling (adding, updating quantities, removing items, calculating totals).
  - Scroll-to-top automation on route changes.
- **Premium Aesthetics:** Added custom CSS radial gradients for simulated lighting effects to match the design's elegant lighting.

## 🛠️ Technologies Used

- React 18
- Vite (Build Tool)
- React Router DOM
- Pure CSS (CSS Variables, Flexbox, Grid, Keyframes Animations)

## 📂 Project Structure

```
src/
├── components/     # Reusable UI components (BookCard, Navbar, Footer, Modal)
├── pages/          # Full page layouts
│   ├── HomePage/   # Main landing page
│   ├── ListPage/   # Browse all books with filtering
│   ├── DetailPage/ # Individual book details
│   └── BagPage/    # Shopping cart and checkout summary
├── data/           # Mock data for books and categories
├── index.css       # Global styles, variables, typography, and utility classes
├── App.jsx         # Main application routing and entry point
└── main.jsx        # React DOM rendering
```

## 💻 Setup & Installation

Follow these steps to run the project locally on your machine:

1. **Clone the repository** (or extract the submitted ZIP file):
   ```bash
   git clone <repository-url>
   cd bookshop-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **View the application**:
   Open your browser and navigate to `http://localhost:5173/`

## ⏱️ Completion Details

- **Test Duration:** 1hour 
- **Candidate:** Phạm Minh Trung
- **Email:** minhtrungbttv@gmail.com
- **School / University:** Ho Chi Minh City University of Technology and Engineering
- **Year of Birth:** 2004

---
*Developed with ❤️ for the EZ Games Frontend Intern Assessment.*
