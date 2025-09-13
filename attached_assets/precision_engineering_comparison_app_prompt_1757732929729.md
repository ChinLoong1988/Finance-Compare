# Precision Engineering Business Financial Benchmarking App

**Project Overview**:  
Create a comprehensive web application for small precision engineering manufacturing companies to benchmark their financial performance (Total Revenue and EBIT) against four major industry competitors: DMG Mori, Okuma Corporation, Yamazaki Mazak Corporation, and FANUC Corporation.

**Target User**:  
- Primary User: Small business owners in precision engineering manufacturing  
- Profile: Entrepreneurs seeking to compare financial performance with industry leaders to guide strategic decisions  

**Core Problem to Solve**:  
Provide small precision engineering manufacturers with a clear comparison of their most recent financial performance against top industry peers to support better decision-making.

**MVP Core Functionality**:  
1. **Data Input System**: Form for company details (Company Name, Owner Email, Mobile Phone, Total Revenue, EBIT). Input validation required.  
2. **Financial Data Integration**: Fetch most recent revenue & EBIT data via Yahoo Finance API for the 4 competitors. Validate and cache data in NeonDB. Handle API errors gracefully.  
3. **Visualization Dashboard**:  
   - Two bar charts: Revenue comparison (top) and EBIT comparison (bottom).  
   - Horizontal layout with company names on Y-axis, values in USD millions on X-axis.  
   - Average line across all 5 companies (user + 4 competitors).  
   - User’s company highlighted with distinct color.  
   - Responsive design for desktop and mobile.  
4. **Comments System**: Right-side panel with user comments, system owner (admin) comments, and approval workflow before publication.  
5. **Data Management**: Persist user input, competitor data, comments, approval status, chart timestamps, and session data in NeonDB.

**Technology Stack**:  
- Frontend: React (with Tailwind CSS for responsive UI).  
- Backend: Node.js with Express for API routes.  
- Database: NeonDB (PostgreSQL) with Prisma ORM.  
- Integrations: Yahoo Finance API (keys stored in Replit Secrets).  
- Authentication: Replit Auth for secure login.  
- Environment: All API keys managed via Replit Secrets.  

**Data Models (NeonDB Schema)**:  
- Users: { userId: string, email: string, mobile: string, companyName: string, revenue: float, ebit: float, createdAt: Date }  
- Competitors: { id: UUID, ticker: string, revenue: float, ebit: float, fiscalYear: int, createdAt: Date }  
- Comments: { id: UUID, userId: string, text: string, approved: boolean, role: enum(user/admin), createdAt: Date }  
- Sessions: { id: UUID, userId: string, lastLogin: Date }  

**User Interface and Experience**:  
- Screens/Pages:  
  - Login (Replit Auth)  
  - Data Entry (company input form)  
  - Dashboard (dual comparison charts + comment panel)  
  - Review & Approval (system owner view for publishing)  
- Design: Clean, professional, responsive.  
- Interactivity: Input validation, hover-over chart details, dynamic averages, comments panel.  

**Backend Requirements**:  
- Endpoints:  
  - POST /user → Save validated company info  
  - GET /competitors → Fetch competitor data from cache/finance API  
  - POST /comments → Add comment (user/system owner)  
  - PUT /comments/:id → Approve/modify comment  
- Logic: Data validation, Yahoo Finance API fetch, error handling, average calculation, chart data preparation.  

**Error Handling and Edge Cases**:  
- Invalid input → show clear error messages.  
- API failures → fallback cached data + retry option.  
- Missing competitor data → placeholder with warning.  
- Unauthorized actions → role-based access enforced.  

**Performance and Security**:  
- Response <2s for standard queries.  
- API keys in Replit Secrets; sensitive data encrypted in NeonDB.  
- HTTPS enforced.  
- Accessible charts and clear labels for inputs.  

**Iteration Instructions**:  
- Build MVP with form, data fetch, bar chart, and comments system first.  
- File structure: /frontend, /backend, /utils.  
- Provide README with setup steps (npm install, configure Replit Secrets).  
- Iteratively expand to support export, advanced analytics, or predictive insights.  

**Additional Notes**:  
- Deploy fully on Replit with environment setup.  
- Include code comments for Replit Auth, NeonDB queries, and API integrations.  
