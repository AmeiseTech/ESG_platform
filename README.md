# ESG Compliance SaaS Platform

A comprehensive Environmental, Social, and Governance (ESG) compliance management system built with Next.js, TypeScript, and Tailwind CSS.

## Features

### Core Features
- **Multi-tenant Architecture** - Support for multiple organizations with isolated data
- **Authentication & Authorization** - JWT-based auth with role-based access control
- **Framework Management** - Support for GRI, SASB, TCFD, ISO 14001, and UN SDGs
- **Workflow Builder** - Visual drag-and-drop workflow designer with DAG validation
- **Task Management** - Create, assign, and track compliance tasks
- **Evidence Upload** - Secure file upload with S3 presigned URLs
- **Review & Approval** - Multi-reviewer approval workflows with audit trails
- **Reporting & Analytics** - Compliance dashboards with KPI tracking
- **Auditor Dashboard** - Read-only access to audit logs and submission history

### Technical Features
- Server-side rendering with Next.js App Router
- TypeScript for type safety
- Tailwind CSS for styling
- React Query/SWR for data fetching
- React Hook Form + Zod for form validation
- Recharts for data visualization
- Drag-and-drop with react-dnd
- Mock API for development

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd esg-saas
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Run the development server
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Credentials
- Email: `admin@company.com`
- Password: `demo123`

## Project Structure

\`\`\`
esg-saas/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── login/             # Authentication
│   ├── dashboard/         # Main dashboard
│   ├── frameworks/        # Framework management
│   ├── workflow/          # Workflow builder
│   ├── tasks/             # Task management
│   ├── reviews/           # Review workflows
│   ├── reports/           # Reporting & analytics
│   └── auditor/           # Auditor dashboard
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── protected-layout.tsx
│   ├── top-nav.tsx
│   ├── side-nav.tsx
│   └── [feature]-content.tsx
├── lib/                   # Utility functions
├── api/                   # API routes
│   └── mock/             # Mock API endpoints
├── __tests__/            # Test files
└── public/               # Static assets
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Frameworks
- `GET /api/frameworks` - List frameworks
- `POST /api/frameworks` - Create framework
- `PUT /api/frameworks/:id` - Update framework
- `DELETE /api/frameworks/:id` - Delete framework

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Reviews
- `GET /api/reviews` - List reviews
- `POST /api/reviews/:id/approve` - Approve submission
- `POST /api/reviews/:id/reject` - Reject submission

### Reports
- `GET /api/reports/compliance` - Compliance metrics
- `GET /api/reports/audit-logs` - Audit logs

## Testing

### Run Tests
\`\`\`bash
npm run test
\`\`\`

### Run Tests with Coverage
\`\`\`bash
npm run test:coverage
\`\`\`

### E2E Tests
\`\`\`bash
npm run test:e2e
\`\`\`

## Development

### Code Style
- ESLint for linting
- Prettier for formatting
- TypeScript for type checking

### Run Linter
\`\`\`bash
npm run lint
\`\`\`

### Format Code
\`\`\`bash
npm run format
\`\`\`

## Deployment

### Deploy to Vercel
\`\`\`bash
npm run build
vercel deploy
\`\`\`

### Environment Variables
Set the following environment variables in your deployment platform:
- `NEXT_PUBLIC_API_URL` - API base URL
- `DATABASE_URL` - Database connection string
- `JWT_SECRET` - JWT signing secret
- `AWS_ACCESS_KEY_ID` - AWS access key
- `AWS_SECRET_ACCESS_KEY` - AWS secret key
- `AWS_S3_BUCKET` - S3 bucket name

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@esgcompliance.com or open an issue on GitHub.
