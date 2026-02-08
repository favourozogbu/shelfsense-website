# ShelfSense Website

Youth-led initiative reducing food waste and feeding communities through smart inventory management.

## 🌱 About ShelfSense

ShelfSense is a technology platform that connects grocery stores, restaurants, and food retailers with local communities to prevent food waste before it happens. Through smart tracking, proactive alerts, and community partnerships, we're creating a sustainable food ecosystem in Dubai, UAE.

## ✨ Features

- **Responsive Design**: Looks perfect on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **Fast Loading**: Optimized for performance
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Accessibility**: WCAG compliant

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn

### Installation

1. Extract or clone the project files

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## 📦 Deploy to Vercel

### Method 1: GitHub (Recommended)

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/shelfsense-website.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

### Method 2: Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#4A7C59',  // Main green
  beige: '#D4C5A9',    // Accent beige
}
```

### Content

Edit `app/page.tsx` to modify:
- Hero text
- Statistics
- Features
- Partners
- Contact information

### Images

Replace files in `public/images/`:
- `logo.png` - ShelfSense logo
- `volunteers.jpg` - Hero background
- `claw-machine.jpg` - Solution section image

## 📁 Project Structure

```
shelfsense-website/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── public/
│   └── images/           # Images
├── next.config.js        # Next.js config
├── tailwind.config.js    # Tailwind config
└── package.json          # Dependencies
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)
- **Deployment**: Vercel

## 📧 Contact

- **Email**: shelfsense.info@gmail.com
- **Phone**: (971) 52-123-4567
- **Location**: Dubai, UAE

## 📄 License

© 2025 ShelfSense. All rights reserved.

Made with 💚 by youth for the community
