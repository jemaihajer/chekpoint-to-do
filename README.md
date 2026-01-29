# 📝 Todo Mini App

A minimal, modern task-management application built with vanilla HTML, CSS, and JavaScript. No frameworks required!

## ✨ Features

- ✅ **Add new tasks** - Quickly add tasks with Enter key or button click
- ✅ **Mark as completed** - Check off completed tasks
- ✅ **Delete tasks** - Remove tasks you no longer need
- ✅ **Filter tasks** - View All, Active, or Completed tasks
- ✅ **Auto-save** - Tasks persist in localStorage automatically
- ✅ **Responsive design** - Works perfectly on desktop and mobile
- ✅ **Modern UI** - Beautiful gradient design with smooth animations

## 🚀 Getting Started

### Local Development

1. **Clone or download** this repository
2. **Open** `index.html` in your browser
3. **Start adding tasks!**

That's it! No build process, no dependencies, no installation required.

## 📁 Project Structure

```
todo app/
├── index.html      # HTML structure
├── style.css       # Styling and animations
├── script.js       # Application logic
└── README.md       # This file
```

## 🛠️ Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox, gradients, and animations
- **JavaScript (ES6+)** - Vanilla JS with no frameworks
- **localStorage API** - For data persistence

## 💡 Usage

### Adding Tasks
- Type your task in the input field
- Press **Enter** or click the **Add Task** button

### Managing Tasks
- **Check the checkbox** to mark a task as completed
- **Click Delete** to remove a task
- Use the **filter buttons** to view:
  - **All** - See all tasks
  - **Active** - See only incomplete tasks
  - **Completed** - See only finished tasks

### Data Persistence
All tasks are automatically saved to your browser's localStorage. Your tasks will be there when you return!

## 🌐 Deployment (GitHub Pages)

### Method 1: Using GitHub Web Interface

1. **Create a new repository** on GitHub
2. **Upload files:**
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. **Go to Settings** → **Pages**
4. **Select source:** Deploy from a branch
5. **Choose branch:** main (or master)
6. **Choose folder:** / (root)
7. **Click Save**
8. Wait a few moments, then visit: `https://yourusername.github.io/repository-name`

### Method 2: Using Git Commands

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Todo Mini App"

# Add remote repository
git remote add origin https://github.com/yourusername/repository-name.git

# Push to GitHub
git branch -M main
git push -u origin main

# Enable GitHub Pages
# Go to repository Settings → Pages → Select 'main' branch → Save
```

### Accessing Your Live App

After deployment, your app will be available at:
```
https://yourusername.github.io/repository-name/todo%20app/
```

## 🎨 Customization

### Change Colors

Edit the gradient colors in `style.css`:

```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Modify Styling

All styles are in `style.css`. Feel free to customize:
- Colors
- Fonts
- Spacing
- Animations
- Layout

## 📱 Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## 🤝 Contributing

This is a learning project, but feel free to:
- Fork the repository
- Make improvements
- Submit pull requests

## 📄 License

Free to use for learning and personal projects.

## 🎓 Learning Resources

This project demonstrates:
- DOM manipulation
- Event handling
- localStorage API
- Array methods (map, filter, forEach)
- Template literals
- ES6+ JavaScript features
- Responsive design with CSS
- Animations and transitions

## 📞 Support

If you encounter any issues or have questions:
1. Check that JavaScript is enabled in your browser
2. Verify localStorage is not disabled
3. Try clearing your browser cache
4. Open browser console to check for errors

---

**Happy Task Managing! 🎉**

Made with ❤️ using Vanilla JavaScript