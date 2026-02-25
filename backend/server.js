const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- DATABASE (TEMP MEMORY) ---------------- */

let users = [];

let products = [

{
id:1,
title:"iPhone 15",
price:80000,
category:"mobiles",
rating:4,
image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400"
},

{
id:2,
title:"Samsung S24",
price:75000,
category:"mobiles",
rating:4,
image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400"
},

{
id:3,
title:"OnePlus 12",
price:65000,
category:"mobiles",
rating:4,
image:"https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400"
},

{
id:4,
title:"Sony WH-1000XM5",
price:19999,
category:"electronics",
rating:5,
image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400"
},

{
id:5,
title:"Gaming Mouse",
price:2499,
category:"electronics",
rating:4,
image:"https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400"
},

{
id:6,
title:"Men's Hoodie",
price:1499,
category:"fashion",
rating:4,
image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400"
},

{
id:8,
title:"Table Lamp",
price:1299,
category:"home & kitchen",
rating:4,
image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400"
},

{
id:9,
title:"Wall Shelf",
price:2199,
category:"home & kitchen",
rating:4,
image:"https://images.unsplash.com/photo-1583845112239-97ef1341b271?w=400"
},

{
id:10,
title:"Nike Shoes",
price:3499,
category:"shoes",
rating:5,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
},

{
id:11,
title:"Running Shoes",
price:2999,
category:"shoes",
rating:4,
image:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400"
},

{
id:12,
title:"Denim Jacket",
price:1999,
category:"fashion",
rating:4,
image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400"
},

{
id:13,
title:"Modern Sofa",
price:15999,
category:"home & kitchen",
rating:5,
image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400"
}

];

/* ---------------- REGISTER ---------------- */

app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const userExists = users.find(u => u.email === email);

  if (userExists) {
    return res.status(409).json({ message: "User already exists" });
  }

  users.push({ name, email, password });

  res.status(201).json({ message: "Registered successfully" });
});

/* ---------------- LOGIN ---------------- */

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login success",
    user: { name: user.name, email: user.email }
  });
});

/* ---------------- GET PRODUCTS ---------------- */

app.get("/api/products", (req, res) => {
  res.json(products);
});

/* ---------------- ADMIN ADD PRODUCT ---------------- */

app.post("/api/admin/add-product", (req, res) => {

  const { title, price, category, image } = req.body;

  if (!title || !price || !category || !image) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newProduct = {
    id: products.length + 1,
    title,
    price,
    category,
    rating: 4,
    image
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product added",
    product: newProduct
  });
});

/* ---------------- DEFAULT ROUTE ---------------- */

app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

/* ---------------- SERVER ---------------- */

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
