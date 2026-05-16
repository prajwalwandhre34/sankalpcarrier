# How to Run the Website Locally

## Problem Fixed ✅
- Created **index.html** (GitHub Pages now has an entry point)
- All CSS and JS paths are correctly set up

## Run Locally in VS Code - Choose One Option:

### **Option 1: Live Server Extension (Easiest)**
1. Install extension: Open VS Code Extensions (Ctrl+Shift+X)
2. Search for **"Live Server"** by Ritwick Dey
3. Click Install
4. Right-click on `index.html` in the file explorer
5. Select **"Open with Live Server"**
6. Browser opens at `http://127.0.0.1:5500`

### **Option 2: Python Built-in Server**
1. Open Terminal in VS Code (Ctrl+`)
2. Navigate to your project folder:
   ```bash
   cd "d:\Sankalp Carreier acadmy"
   ```
3. Run:
   ```bash
   python -m http.server 8000
   ```
4. Open browser: `http://localhost:8000`

### **Option 3: Node.js http-server**
1. Install globally (if you have Node.js):
   ```bash
   npm install -g http-server
   ```
2. Navigate to project folder in terminal
3. Run:
   ```bash
   http-server
   ```
4. Open the provided localhost URL

## GitHub Pages Setup

To fix the 404 error on GitHub:
1. Make sure `index.html` is at the root of your repository
2. Push all files including the new `index.html`
3. Your site will be live at: `https://prajwalwandhre34.github.io/sankalcarrier/`

## Files Summary
- ✅ **index.html** - Main page (newly created)
- ✅ **prahar-defence-academy.html** - Original file (keep for backup)
- ✅ **prahar-defence-academy.css** - Stylesheet
- ✅ **prahar-defence-academy.js** - JavaScript functionality
- ✅ **Image/** folder - Contains all images
