# 💻 Custom Server Builder

## 📌 Project Overview

**Custom Server Builder** is a Node.js project where a basic HTTP server is created using the built-in `http` module (without using Express.js). The server handles multiple routes, returns different types of responses, processes query parameters, and manages proper HTTP status codes.

---

## 💡 Objective

* Build a server using Node.js core modules
* Understand how routing works without frameworks
* Handle different response types (HTML, JSON, Text)
* Work with query parameters
* Implement proper error handling (404)

---

## 🧩 Features

✅ Create HTTP server using `http` module
✅ Handle multiple routes (`/`, `/about`, `/contact`, etc.)
✅ Return different response types:

* HTML
* JSON
* Plain Text
  ✅ Handle query parameters (e.g., `/user?name=Rahul`)
  ✅ Send proper HTTP status codes (200, 404)
  ✅ Basic error handling

---

## 🚀 Project Structure

```
custom-server-builder/
│
├── server.js        # Main server file
└── README.md        # Project documentation
```

---

## 🔧 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/custom-server-builder.git
cd custom-server-builder
```

### 2️⃣ Run the Server

```bash
node server.js
```

### 3️⃣ Open in Browser

```
http://localhost:3000
```

---

## 🔗 Available Routes

| Route              | Description   | Response Type |
| ------------------ | ------------- | ------------- |
| `/`                | Home Page     | HTML          |
| `/about`           | About Page    | HTML          |
| `/contact`         | Contact Page  | Plain Text    |
| `/api`             | API Data      | JSON          |
| `/user?name=Rahul` | Query Example | Dynamic Text  |

---

## 📬 Query Parameter Example

```
http://localhost:3000/user?name=Rahul
```

**Output:**

```
Hello Rahul, welcome to our server!
```

---

## ⚡ Status Codes Used

| Code | Meaning   |
| ---- | --------- |
| 200  | Success   |
| 404  | Not Found |

---

## ❌ Error Handling

If a user visits an undefined route, the server responds with:

```
404 - Page Not Found
```

---

## 🛠️ Technologies Used

* Node.js
* HTTP Module (Core)

---

## 🎯 Learning Outcomes

* Understanding core Node.js server creation
* Routing without frameworks
* Handling HTTP requests and responses
* Managing query parameters
* Working with status codes

---

## ⏳ Duration

**Estimated Time:** 2–3 Hours

---

## 📊 Marking Scheme

| Component               | Marks  |
| ----------------------- | ------ |
| Server Creation         | 2      |
| Route Handling          | 2      |
| Response Types          | 2      |
| Query Handling          | 2      |
| Error Handling + GitHub | 2      |
| **Total**               | **10** |

---

## 🙌 Author

**Your Name**

---

## 📌 Notes

* This project is beginner-friendly
* No external libraries used
* Focus is on core Node.js concepts

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
