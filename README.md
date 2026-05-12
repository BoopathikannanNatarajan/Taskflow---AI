# TaskFlow AI - Modern SaaS Productivity Platform

TaskFlow AI is a premium SaaS application designed for high-performance teams to manage projects, tasks, and analytics with ease.

## Features

- **Project Management**: Create, edit, and track projects with priorities and due dates.
- **Task Management**: Real-time task tracking with status updates and filtering.
- **Analytics Dashboard**: Visualized performance metrics using Recharts.
- **AI-Powered Insights**: Smart suggestions for workflow optimization.
- **Authentication**: Secure JWT-based authentication using NextAuth.
- **Responsive UI**: Fully mobile-responsive design with a modern glassmorphism aesthetic.
- **Team Collaboration**: Mock collaboration tools for team management.

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB instance (Local or Atlas)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_uri
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

The application is optimized for [Vercel](https://vercel.com/). Ensure you add your environment variables in the Vercel dashboard.

---

Built with ❤️ by the TaskFlow AI Team.
