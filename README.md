# Horizon Educational System & HESOS Academy Landing Page

Welcome to the official single-page landing page website for **Horizon Educational System of School** and **HESOS Academy**. This project has been crafted to deliver an exceptionally premium, modern, and mobile-first experience using clean semantic HTML5, modern CSS3 (Flexbox/Grid), and vanilla JavaScript.

---

## 🚀 Getting Started

The project is entirely self-contained and does not require a complex build system, Node.js packages, or compilation. You can run and view the website instantly.

### Option 1: Direct Open
1. Double-click or open `index.html` in any web browser (Chrome, Firefox, Safari, Edge, etc.).

### Option 2: Live Server (Recommended for Development)
If you are using **VS Code**:
1. Install the **Live Server** extension.
2. Click **Go Live** at the bottom-right status bar or right-click `index.html` and choose **Open with Live Server**.

---

## 📁 File Structure

The project code is modularized across three main files:

```text
Horizon/
├── index.html     # Semantic structure, SVG icons, and text content
├── styles.css     # Premium styling, animations, colors, and media queries
├── script.js      # Animations (Intersection Observer), interactive forms, and navigation logic
└── README.md      # Project documentation and deployment guide
```

---

## 🎨 Design & Customization Details

### Color Palette
The website styles are driven by a robust set of CSS Custom Properties (variables) defined in `styles.css`. You can customize the core theme by modifying these values inside the `:root` block:

* **Primary Navy Blue** (`--primary-navy`): `#0F2027`
* **Accent Crimson Red** (`--accent-red`): `#C0392B`
* **Light Neutral Backgrounds** (`--bg-white`, `--bg-off-white`): `#FFFFFF` and `#FAF9F6`

### Typography
We import modern sans-serif typefaces from Google Fonts:
* **Montserrat:** High-character headings and branding details.
* **Inter:** Highly legible, clean body copy.

---

## 🛠️ Modifying Content

### 1. Changing Contact Information
To update the school's telephone, email, or address, locate the `<footer>` section (line 330+) in `index.html` and modify the corresponding values.

### 2. Updating WhatsApp Numbers and Message
The floating WhatsApp button and Hero Call-To-Action buttons link to WhatsApp. The links are formatted as:
```text
https://wa.me/923423431623?text=Hello%2C%20I%20am%20interested%20in%20admission%20details.
```
* Change `923423431623` to your target phone number (include country code, omit leading zeros or `+`).
* Modify the pre-filled text after `?text=` using standard URL encoding (e.g., `%20` for spaces).

### 3. Adding Images or Replacing Logo
* **Logo:** The logo is currently rendered using a crisp, high-resolution inline SVG so that it renders beautifully on all screen resolutions and requires no asset files. If you wish to replace it with an image file, replace the `<svg>` block in the `<header>` with an `<img src="logo.png" alt="Horizon Logo">` tag.

---

## 📄 License & Standards

Designed with modern web standards (SEO meta tags, responsive viewport scales, semantic HTML5, active state event listeners, and lazy scroll indicators). All rights reserved &copy; 2026.
