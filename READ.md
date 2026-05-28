# BookStore API

Backend app developed with Node.js, Express, MongoDB, Mongoose, Handlebars, and Socket.IO.

## Features

* Product CRUD
* Cart management
* MongoDB persistence
* Pagination and filtering
* Dynamic views with Handlebars
* Real-time updates using WebSockets
* DAO architecture
* Middleware validation
* Error handling

---

# Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* Handlebars
* Socket.IO

---

# Project Structure

```txt id="wnl2j0"
src/
  dao/
    mongo/
    fs/
  models/
  routes/
  middlewares/
  public/
  views/
  app.js
```

---

# Installation

Clone repository:

```bash id="4xofow"
git clone https://github.com/HSC2121/bookstore-api-nodejs.git
```

Install dependencies:

```bash id="u3zbqf"
npm install
```

---

# MongoDB

Make sure MongoDB is running locally.

Database used:

```txt id="4p2kfx"
ecommerce
```

---

# Run Project

Development mode:

```bash id="3muj6x"
npm run dev
```

Server runs on:

```txt id="amuhvf"
http://localhost:8080
```

---

# Main Routes

## Products

```txt id="vml2nz"
/api/products
```

## Carts

```txt id="3y5qk0"
/api/carts
```

---

# Views

## Products

```txt id="lhm11g"
/products
```

## Product Detail

```txt id="4b86yr"
/products/:pid
```

## Cart

```txt id="ysrzib"
/carts/:cid
```

---

# Real-Time Functionality

Socket.IO is implemented to automatically update products in real time.

---

# Author

Developed by HSC.
