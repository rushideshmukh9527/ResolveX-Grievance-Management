

\# ResolveX – Smart Issue \& Grievance Management Platform



ResolveX is a MERN stack web application that allows users to submit grievances and track their resolution, while administrators can manage complaints and update their status.



\## Features



\- User registration and login

\- Secure password hashing using bcrypt

\- JWT-based authentication

\- Role-based access control

\- Submit and track grievances

\- View grievance status

\- Admin dashboard to manage all complaints

\- Update complaint status

\- MongoDB database integration



\## Technology Stack



\*\*Frontend\*\*

\- React.js

\- JavaScript

\- CSS

\- Axios



\*\*Backend\*\*

\- Node.js

\- Express.js

\- REST APIs

\- JWT Authentication

\- bcryptjs



\*\*Database\*\*

\- MongoDB

\- Mongoose



\*\*Tools\*\*

\- Git and GitHub

\- Postman

\- VS Code



\## Project Structure



```text

ResolveX/

├── client/

│   ├── public/

│   └── src/

├── server/

│   ├── config/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   └── routes/

├── postman/

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/rushideshmukh9527/ResolveX-Grievance-Management.git

cd ResolveX-Grievance-Management

```



\### 2. Setup Backend



```bash

cd server

npm install

```



Create a `.env` file inside the server folder:



```env

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secret\_key

```



Start the backend:



```bash

node index.js

```



Backend runs at http://localhost:5000



\### 3. Setup Frontend



Open another terminal:



```bash

cd client

npm install

npm run dev

```



Frontend runs at http://localhost:5173



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/auth/register | Register user |

| POST | /api/auth/login | Login user |

| POST | /api/issues | Submit grievance |

| GET | /api/issues | View grievances |

| PATCH | /api/issues/:id | Update grievance |

| DELETE | /api/issues/:id | Delete grievance |



Protected endpoints require a valid JWT token.



\## Workflow



1\. Users register and log in.

2\. Users submit grievances with descriptions, categories and priorities.

3\. Grievances are stored in MongoDB.

4\. Administrators view submitted grievances.

5\. Administrators update grievance statuses.

6\. Users can track the latest status.



\## Author



Rushikesh Deshmukh



GitHub: https://github.com/rushideshmukh9527


## Application Screenshots

### Login Page
![Login Page](screenshots/login.png)

### User Dashboard
![User Dashboard](screenshots/user-dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)



