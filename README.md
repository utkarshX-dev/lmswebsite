# Course Selling Website

A full-stack online learning marketplace where educators can create and publish courses, students can browse and enroll in them, and users can interact through authentication, profile management, reviews, AI-assisted search, and secure payments.

This project is built as a practical example of a modern learning management system (LMS) with a React frontend, an Express backend, MongoDB as the database, and several third-party services for media storage, email delivery, and payments.

---

## 1. Why this project exists

This project was created to demonstrate how a course-selling platform works end to end.

It covers the core workflow of a real-world educational marketplace:

- Educators can publish courses and organize lectures.
- Students can discover courses, enroll, and consume content.
- The system handles identity, access control, payments, and media uploads.
- The app includes review functionality and AI-powered search to improve the learning experience.

In short, the project combines multiple real-world concerns into one complete application:

- User authentication
- Role-based access
- Course and lecture management
- Payment verification
- Cloud-based media handling
- Search and recommendation logic

---

## 2. What this application does

The application supports two main user roles:

### Student
- Sign up or log in
- Browse published courses
- View course details
- Enroll in a course through payment
- Access enrolled courses
- Leave reviews
- Search for courses with AI assistance

### Educator
- Create and manage courses
- Add lectures to courses
- Edit course and lecture content
- Publish or unpublish courses
- View creator-specific dashboards and course collections

---

## 3. Architecture overview

The project is divided into two main parts:

- Frontend: React + Vite + Redux Toolkit + React Router
- Backend: Node.js + Express + MongoDB + Mongoose

### High-level flow

1. The frontend sends requests to the backend API.
2. The backend validates the request and uses middleware for authentication.
3. The backend reads or writes data in MongoDB through Mongoose models.
4. Uploaded files are stored temporarily and then sent to Cloudinary.
5. Payments are initiated and verified through Razorpay.
6. The frontend updates its Redux state and renders the relevant UI.

---

## 4. Tech stack

### Frontend
- React
- Vite
- React Router DOM
- Redux Toolkit
- Tailwind CSS
- Axios
- React Toastify
- React Icons
- Chart.js (used in educator-related UI)

### Backend
- Node.js
- Express.js
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs for password hashing
- cookie-parser for auth cookies
- multer for file uploads
- Cloudinary for media upload
- Nodemailer for password reset emails
- Razorpay for payment processing
- Google Gemini AI for AI-based course search

---

## 5. Folder structure and responsibilities

### Root
- README.md: project documentation
- PROJECT_SUMMARY.md: brief project summary file

### Backend
- server.js: backend entry point and API route registration
- package.json: backend dependencies and scripts

#### Backend config
- connectDB.js: connects the app to MongoDB
- cloudinary.js: uploads files to Cloudinary
- sendMail.js: sends OTP/password reset emails
- token.js: generates JWTs

#### Backend controller
- authController.js: signup, login, logout, OTP, reset password, Google auth
- courseController.js: course and lecture CRUD logic
- orderController.js: Razorpay order creation and payment verification
- reviewController.js: course review management
- searchController.js: AI-based course search using Gemini
- userController.js: current user fetch and profile update

#### Backend middlewares
- isAuth.js: verifies the user token from cookies
- multer.js: handles file uploads to the local server before cloud processing

#### Backend model
- userModel.js: user schema
- courseModel.js: course schema
- lectureModel.js: lecture schema
- reviewModel.js: review schema

#### Backend routes
- authRoute.js: authentication endpoints
- courseRoutes.js: course, lecture, creator, and AI search routes
- paymentRoute.js: payment-related endpoints
- reviewRoute.js: review endpoints
- userRoute.js: profile and current-user endpoints

### Frontend
- package.json: frontend dependencies and scripts
- vite.config.js: Vite configuration
- index.html: HTML entry point

#### Frontend src
- main.jsx: bootstraps React application
- App.jsx: main routing layer and global initialization logic
- index.css: global styling

#### Frontend components
- Navbar, Footer, Home, About, ReviewPage, Card, CardPage, ExploreCourses, Recruiters, NotFound, AppLoader, ConfirmModal, etc.

#### Frontend pages
- Home, Login, Signup, ForgetPassword, Profile, EditProfile
- AllCourses, ViewCourse, ViewLecture, MyEnrolledCourses, SearchWithAi
- Educator dashboard and course/lecture management pages

#### Frontend hooks
- getCurrentUser.js: fetches the logged-in user on app load
- getCreatorCourse.js: retrieves educator-created courses
- getPublishedCourse.js: retrieves published courses for students
- getAllReviews.js: fetches all reviews

#### Frontend redux
- store.js: root Redux store
- userSlice.js: user auth/profile state
- courseSlice.js: course data state
- lectureSlice.js: lecture state
- reviewSlice.js: review state

---

## 6. Core application logic

### 6.1 Authentication and authorization

The authentication flow is based on JWTs stored in HTTP-only cookies.

#### How it works
1. A user signs up or logs in.
2. The backend hashes the password using bcrypt.
3. A JWT is generated with the user ID.
4. The token is sent in a secure cookie.
5. Every protected route uses the isAuth middleware.
6. The middleware reads the token from the cookie, verifies it, and attaches the user ID to the request.

This ensures that private routes such as profile editing, course creation, and payment verification are only accessible to authenticated users.

#### Why cookies are used
- They are automatically sent with future requests.
- The cookie is marked as HTTP-only for security.
- The app avoids storing tokens in local storage for this flow.

### 6.2 Signup and login logic

#### Signup
- Validates the email format.
- Ensures the password is long enough.
- Prevents duplicate accounts.
- Hashes the password.
- Creates a new user in MongoDB.
- Generates a JWT and stores it in a cookie.

#### Login
- Checks whether the user exists.
- Compares the submitted password with the stored hash.
- Generates a new token if the password is correct.
- Returns user data without exposing the password.

### 6.3 Password reset flow

The project includes a secure password reset mechanism using OTP.

#### Flow
1. User enters an email.
2. The backend checks whether that email belongs to an existing account.
3. A random 4-digit OTP is generated.
4. The OTP is stored temporarily in the user document.
5. The OTP is sent to the user via email using Nodemailer.
6. The user submits the OTP.
7. If the OTP is valid and not expired, the user can set a new password.

This protects the account even if the user forgets the original password.

### 6.4 Profile management

Authenticated users can update their profile.

The backend accepts:
- name
- description
- profile photo

The photo is uploaded through multer to a temporary local folder and then sent to Cloudinary. The resulting secure URL is stored in the user record.

### 6.5 Course creation and publishing logic

Educators create courses with a title and category.

The course record includes:
- title
- subtitle
- description
- category
- level
- price
- thumbnail
- creator reference
- lecture references
- enrollment details
- publication state

#### Publishing logic
- A course is created initially with a default unpublished state.
- Only published courses are shown to students in public browsing.
- The educator can later update the course and set its published state.

### 6.6 Lecture management logic

Each course can contain multiple lectures.

The flow is:
1. An educator creates a lecture under a specific course.
2. The lecture is stored in the Lecture collection.
3. The lecture ID is pushed into the course’s lectures array.
4. The educator can later edit the lecture title, preview availability, or video content.

Lecture video files are also uploaded through multer and Cloudinary.

### 6.7 Enrollment and payment logic

Students can purchase access to a course.

#### Step-by-step
1. The frontend sends the course ID to the backend.
2. The backend creates a Razorpay order using the course price.
3. The client uses the Razorpay order to initiate payment.
4. After payment completes, the frontend sends the payment details back to the backend.
5. The backend verifies the signature using Razorpay’s HMAC logic.
6. If the signature is valid, the student’s enrolledCourses array gets the course ID and the course’s enrolledStudents array gets the user ID.

This ensures that the payment is authenticated before enrollment is confirmed.

### 6.8 Review system logic

Students can review a course after enrolling or after accessing it.

The review controller prevents duplicate submissions by checking whether the current user already reviewed the same course.

Each review contains:
- course reference
- user reference
- rating
- comment

The course document stores an array of review references, allowing the app to associate reviews with specific courses.

### 6.9 AI-powered course search logic

The AI search feature uses Gemini to convert a natural-language search input into a relevant category keyword.

#### Flow
1. The user sends a search query to the backend.
2. The backend sends the query to the Gemini model.
3. The model returns a single relevant keyword from a predefined list.
4. The backend searches MongoDB for published courses where the keyword matches the title, subtitle, description, or category.

This creates a lightweight semantic search experience without needing a full search engine.

---

## 7. Data models in detail

### User model
Represents every account in the system.

Fields include:
- name
- email
- password
- role
- photoURL
- enrolledCourses
- resetOtp
- otpExpires
- isotpVerified

The role field differentiates between student and educator.

### Course model
Represents an educational offering.

Fields include:
- title
- subTitle
- description
- category
- level
- price
- thumbnail
- enrolledStudents
- lectures
- creator
- isPublished
- reviews

### Lecture model
Represents a single unit of learning within a course.

Fields include:
- lectureTitle
- videoUrl
- isPreviewFree

### Review model
Represents a student’s feedback on a course.

Fields include:
- course
- user
- rating
- comment

---

## 8. Frontend state and UI logic

The frontend uses Redux Toolkit for predictable global state.

### User slice
Tracks the authenticated user and loading status.

### Course slice
Tracks creator courses, published courses, and the currently selected course.

### Lecture slice
Tracks lecture data when a course is viewed or edited.

### Review slice
Tracks review data displayed on the UI.

The main App component initializes several hooks on startup:
- current user fetch
- creator course fetch
- published course fetch
- review fetch

This ensures that the app has the latest data as soon as the user opens the interface.

---

## 9. How the app is started

### Backend
From the Backend folder:

```bash
npm install
npm run dev
```

The backend starts on the configured port and connects to MongoDB.

### Frontend
From the Frontend folder:

```bash
npm install
npm run dev
```

The frontend runs through Vite and is typically available on a local development port such as 5173.

---

## 10. Environment variables

The application expects several environment variables.

### Backend
- PORT
- MONGO_URI
- JWT_SECRET
- CLOUDINARY_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET
- USER_EMAIL
- USER_PASSWORD
- RAZORPAY_KEY
- RAZORPAY_SECRET
- GEMINI_API_KEY

### Frontend
- VITE_SERVER_URL

Example:

```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/course-selling-app
JWT_SECRET=your_secret_here
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_secret
USER_EMAIL=your_email@gmail.com
USER_PASSWORD=your_app_password
RAZORPAY_KEY=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret
GEMINI_API_KEY=your_gemini_api_key
VITE_SERVER_URL=http://localhost:8080/api
```

---

## 11. Important implementation notes

- The project uses secure cookies for authentication. In production, cookie settings may need to be adjusted depending on your deployment domain.
- File uploads are first saved locally in the public folder and then uploaded to Cloudinary.
- The app currently uses a simple role-based route protection approach through frontend routes and backend middleware.
- The AI search is intentionally lightweight and uses a fixed list of keywords for predictable output.
- The codebase is a strong educational example, but production hardening would include better validation, error handling, testing, and deployment security checks.

---

## 12. What makes this project valuable

This project is useful because it demonstrates how several common systems work together in a real application:

- Authentication and authorization
- Database modeling
- File handling and media delivery
- Payments and verification
- Role-based product management
- Review systems
- AI integration
- Frontend state management

It is a great foundation for building a larger e-learning platform, subscription service, or online education portal.

---

## 13. Suggested next improvements

If you want to expand this project further, the next logical steps would be:

- Add course video streaming with access control
- Add admin moderation for courses and users
- Add dashboards with sales and enrollment analytics
- Improve search with full-text indexing or vector search
- Add unit and integration tests
- Add Docker support for easy deployment
- Add payment webhooks for production reliability

---

## 14. Summary

This repository is a complete course-selling website with:

- user login and registration
- educator course management
- student enrollment and payments
- review handling
- AI-based course search
- cloud media upload
- secure backend APIs

It is both a functional app and a strong learning project for understanding full-stack web architecture.
