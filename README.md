# Elimufiti - CBC Kenya Educational Platform

## 🎓 About Elimufiti

Elimufiti.com is a comprehensive educational platform providing CBC-aligned teaching and learning resources for Kenyan schools. From pre-primary through senior secondary education, we empower educators with quality materials that support Kenya's Competency-Based Curriculum.

## 🚀 Tech Stack

### Frontend
- **Vercel** - Deployment and hosting
- **React 18** - Modern UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast build tool

### Backend
- **Vultr** - Cloud infrastructure
- **Node.js** - Server runtime
- **PostgreSQL** - Primary database
- **Express.js** - Web framework

### Storage & CDN
- **Cloudflare** - File storage and CDN
- **Cloudflare R2** - Object storage for educational resources
- **Cloudflare Workers** - Edge computing

### Domain & DNS
- **Namecheap** - Domain registration (elimufiti.com)
- **Cloudflare DNS** - DNS management

### Payment Integration
- **M-Pesa API** - Mobile money payments (custom implementation)
- **Safaricom STK Push** - Seamless payment experience (to be configured)

## 📚 Features

### 🎯 Educational Resources
- **45+ CBC-aligned resources** across all education levels
- **11 resource types**: Lesson plans, assessments, mocks, schemes, notes, etc.
- **Multi-file packages** for comprehensive learning materials
- **Premium and free content** options

### 👥 User Management
- **Role-based access** (Students, Staff, Administrators)
- **Subscription management** with M-Pesa integration
- **Profile management** and download tracking

### 📱 Responsive Design
- **Mobile-first approach** for accessibility
- **Progressive Web App** capabilities
- **Offline resource access** (planned)

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Vercel        │    │     Vultr       │    │   Cloudflare    │
│   (Frontend)    │◄──►│   (Backend)     │◄──►│   (Storage)     │
│                 │    │                 │    │                 │
│ • React App     │    │ • Node.js API   │    │ • R2 Storage    │
│ • Static Assets │    │ • PostgreSQL    │    │ • CDN           │
│ • Edge Functions│    │ • Authentication│    │ • Edge Workers  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   Namecheap     │
                    │   (Domain)      │
                    │                 │
                    │ • elimufiti.com │
                    │ • DNS Records   │
                    └─────────────────┘
```

## 💰 Cost Structure

### Monthly Operating Costs
- **Vercel Pro**: $20/month (frontend hosting)
- **Vultr VPS**: $10-25/month (backend server)
- **Cloudflare Pro**: $20/month (storage & CDN)
- **Namecheap Domain**: $1/month (elimufiti.com)
- **M-Pesa Integration**: KSh 500/month + 1.5% per transaction

**Total**: ~$52/month + transaction fees

### Revenue Model
- **Free Tier**: Basic resources, limited downloads
- **Basic Plan**: KSh 500/month - Unlimited downloads
- **Premium Plan**: KSh 1,200/month - All resources + priority support
- **Institution Plan**: KSh 5,000/month - Multi-user access

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation
```bash
# Clone the repository
git clone https://github.com/elimufiti/platform.git
cd platform

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables
```env
VITE_API_URL=https://api.elimufiti.com
VITE_CLOUDFLARE_ACCOUNT_ID=your_account_id
VITE_CLOUDFLARE_API_TOKEN=your_api_token
# M-Pesa credentials (to be configured by you)
# VITE_MPESA_CONSUMER_KEY=your_consumer_key
# VITE_MPESA_CONSUMER_SECRET=your_consumer_secret
```

## 📦 Deployment

### Frontend (Vercel)
```bash
# Deploy to Vercel
vercel --prod
```

### Backend (Vultr)
```bash
# Deploy to Vultr VPS
ssh root@your-vultr-ip
git pull origin main
npm run build
pm2 restart elimufiti-api
```

## 🔧 Development

### Project Structure
```
src/
├── components/          # React components
│   ├── Admin/          # Admin dashboard
│   ├── Auth/           # Authentication
│   ├── Home/           # Landing page
│   ├── Layout/         # Header, Footer
│   ├── Resources/      # Resource management
│   ├── Staff/          # Staff dashboard
│   ├── Subscription/   # Payment & plans
│   └── User/           # User profile
├── types/              # TypeScript definitions
└── App.tsx             # Main application
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Email**: support@elimufiti.com
- **Phone**: +254 700 123 456
- **Website**: https://elimufiti.com

## 🙏 Acknowledgments

- Kenya Institute of Curriculum Development (KICD) for CBC guidelines
- Kenyan educators for content validation
- Open source community for tools and libraries

---

**Elimufiti** - Empowering Kenyan Education Through Technology 🇰🇪