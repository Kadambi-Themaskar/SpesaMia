# SpesaMia - Ghar Ki List

SpesaMia is a MERN Stack app to manage daily home grocery list and expenses.
Family members can add items in one shared list, price comes automatically, and full list can be shared as an image on WhatsApp.

## Features
- Login / Signup with Family Code
- Add / Delete / Complete Ghar Ki List
- Auto Price from Chandrapur Rates
- Date Wise List
- Family Group - Add Family from Contacts
- Share - Create Image of Full List
- 22 Languages - Hindi, Marathi, English, Bengali, Tamil, Telugu etc.
- Hindi Typing - Type in English, Get Hindi - kadambi -> kadambi in Hindi
- Data Saved - List remains after refresh

## Technologies Used
- Frontend: React.js (Vite)
- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Tools: VS Code, Code0, GitHub

## Project Structure
SpesaMia/
  client/ - React Frontend (App.jsx)
  server/ - Node + Express Backend (server.js)

## How To Run
Backend:
cd server
npm install
node server.js

Frontend:
cd client
npm install
npm run dev

Open in browser: http://localhost:5173

## AI Development Experience - Code0

I used Code0 VS Code Extension during development. I took help from Code0 but I verified every code myself.

1. Understanding Code
I asked: "Explain this App.jsx in Hindi"
Code0 explained: Login state, List state, Language state.
I verified: Login shows user name, Adding item increases total.
Outcome: I understood full flow.

2. Creating Backend API
I asked: "Create Express APIs for login and list"
Code0 gave: /api/signup, /api/login, /api/items, /api/items/:id
I verified: Ran node server.js, checked Server running in terminal.
Outcome: Backend works correctly.

3. MongoDB Model
I asked: "Create MongoDB model for User and Item"
Code0 gave: User Schema - name, phone, password, familyCode. Item Schema - name, qty, price, date, done.
I verified: Checked required fields and data types.
Outcome: Database structure is correct.

4. Debugging
Problem: localhost:5173 showed Failed to Load Page
I asked Code0 for reason.
Code0 said: Frontend server is stopped, run npm run dev again.
I verified: Ran npm run dev, page came back.
Outcome: Bug fixed.

5. Refactoring
I asked: "Make this code clean, separate Hindi typing function"
Code0 suggested: Keep romanToHindi function separate on top.
I verified: After separating, kadambi to Hindi still works.
Outcome: Code is clean and readable.

## Future Scope
- Connect live MongoDB Atlas
- Direct WhatsApp share
- Monthly expense report

## Author
Kadambi Kishor Themaskar
Chandrapur, Maharashtra
