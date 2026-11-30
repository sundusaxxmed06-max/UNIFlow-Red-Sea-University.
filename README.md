# UNIFlow — Red Sea University

A polished React/Vite front-end prototype for a university digital admission portal.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local address printed by Vite (usually http://localhost:5173).

## Included in this prototype
- Student portal overview and admission journey
- Student application form (saved to browser localStorage)
- Document center with demo upload status
- Fee summary and payment screen (no real payment processing)
- Admin view with sample applicant queue and analytics
- Demo admission assistant with fixed sample answers
- Responsive layout and supplied Red Sea University logo

## Important prototype limitations
This is the **front-end prototype**, not a production-ready university system. It uses sample data. Application edits are stored in the current browser only. File uploads are not sent to a server. The AI guide is a scripted demo, not connected to an AI API or official university data. Payments are illustrative only and no money is collected.

## Next development phase
Build a secure backend (Node.js/Express), database (MongoDB), real authentication and role permissions, private document storage, audit logs, verified payment-provider integration, real notifications, and an AI assistant grounded in approved university information. Confirm official faculties, programs, fees, deadlines, and admission requirements with Red Sea University before launch.
