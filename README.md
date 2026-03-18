# Full-Stack Blog API (Ostad Assignment)

A robust and secure RESTful Blog API built with Node.js, Express.js, and MongoDB. It features user authentication, ownership-based CRUD operations, and cloud-based image uploads.

## Key Features
* **User Authentication:** Secure Sign-up and Login using JWT.
* **Blog CRUD Operations:** Create, Read, Update, and Delete blog posts.
* **Ownership Validation:** Strict security ensures users can only edit or delete their own blogs.
* **Image Upload:** Integrated with **Cloudinary** and **Multer** for seamless image handling.
* **My Blogs:** A dedicated endpoint for users to view their personal blog posts.

## Technology Stack
* **Runtime:** Node.js (v24.11.1)
* **Framework:** Express.js
* **Database:** MongoDB (Mongoose)
* **Authentication:** JSON Web Token (JWT) & Bcrypt.js
* **File Storage:** Cloudinary & Multer

## Local Setup Guide

1. Clone or download the project repository.
2. Install the necessary dependencies:
   ```bash
   npm install