//lawon.25@ichat.sp.edu.sg adminNo: 2535032
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { createRequire, findPackageJSON } from 'module';
import { error } from 'console';
import { privateEncrypt } from 'crypto';

const require = createRequire(import.meta.url);
const swaggerDocument = require('./swagger-output.json');

const app = express();

app.use(express.json());

// Swagger UI documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// In-memory data arrays
let snacks = [
  { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
  { id: 2, name: 'Cookies', price: 3.49, quantity: 30 },
  { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
  { id: 4, name: 'Pretzels', price: 4.49, quantity: 40 },
  { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
  { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
  { id: 7, name: 'Trail Mix', price: 5.99, quantity: 25 },
  { id: 8, name: 'Gummy Bears', price: 3.25, quantity: 90 },
  { id: 9, name: 'Beef Jerky', price: 7.99, quantity: 15 },
  { id: 10, name: 'Rice Cakes', price: 3.99, quantity: 35 },
];

let electronics = [
  { id: 1, name: 'Headphones', price: 29.99, quantity: 20 },
  { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
  { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
  { id: 4, name: 'Keyboard', price: 49.99, quantity: 30 },
  { id: 5, name: 'Webcam', price: 39.99, quantity: 25 },
  { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
  { id: 7, name: 'Monitor Stand', price: 24.99, quantity: 15 },
  { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
  { id: 9, name: 'Power Bank', price: 34.99, quantity: 35 },
  { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
];

// GET / - return all products, with optional category, maxPrice, and sort
app.get('/', (req, res) => {
  const category = req.query.category;
  const maxPrice = req.query.maxPrice;
  const sort = req.query.sort;

  if (maxPrice !== undefined) {
    const parsed = Number(maxPrice);
    if (isNaN(parsed) || parsed <= 0) {
      return res.json({ error: 'Invalid maxPrice. Must be a positive number.' });
    }
  }

  if (sort !== undefined && sort !== 'asc' && sort !== 'desc') {
    return res.json({ error: "Invalid sort. Use 'asc' or 'desc'." });
  }

  if (category !== undefined && category !== 'snacks' && category !== 'electronics') {
    return res.json({ error: "Invalid category. Use 'snacks' or 'electronics'." });
  }

  const applyFilters = (items) => {
    let results = items.slice();
    if (maxPrice !== undefined) {
      results = results.filter(item => item.price <= Number(maxPrice));
    }
    if (sort === 'asc') {
      results.sort((a, b) => a.price - b.price);
    } else if (sort === 'desc') {
      results.sort((a, b) => b.price - a.price);
    }
    return results;
  };

  if (category === 'snacks') {
    return res.json(applyFilters(snacks));
  }
  if (category === 'electronics') {
    return res.json(applyFilters(electronics));
  }

  res.json({
    snacks: applyFilters(snacks),
    electronics: applyFilters(electronics),
  });
});

// GET /snacks - return all snacks, with optional maxPrice filter and sort
app.get('/snacks', (req, res) => {
  const maxPrice = req.query.maxPrice;
  const sort = req.query.sort;

  if (maxPrice !== undefined) {
    const parsed = Number(maxPrice);
    if (isNaN(parsed) || parsed <= 0) {
      return res.json({ error: 'Invalid maxPrice. Must be a positive number.' });
    }
  }

  if (sort !== undefined && sort !== 'asc' && sort !== 'desc') {
    return res.json({ error: "Invalid sort. Use 'asc' or 'desc'." });
  }

  let results = snacks.slice();

  if (maxPrice !== undefined) {
    results = results.filter(item => item.price <= Number(maxPrice));
  }

  if (sort === 'asc') {
    results.sort((a, b) => a.price - b.price);
  } else if (sort === 'desc') {
    results.sort((a, b) => b.price - a.price);
  }

  res.json(results);
});

// GET /electronics - return all electronics, with optional maxPrice filter and sort
app.get('/electronics', (req, res) => {
  const maxPrice = req.query.maxPrice;
  const sort = req.query.sort;

  if (maxPrice !== undefined) {
    const parsed = Number(maxPrice);
    if (isNaN(parsed) || parsed <= 0) {
      return res.json({ error: 'Invalid maxPrice. Must be a positive number.' });
    }
  }

  if (sort !== undefined && sort !== 'asc' && sort !== 'desc') {
    return res.json({ error: "Invalid sort. Use 'asc' or 'desc'." });
  }

  let results = electronics.slice();

  if (maxPrice !== undefined) {
    results = results.filter(item => item.price <= Number(maxPrice));
  }

  if (sort === 'asc') {
    results.sort((a, b) => a.price - b.price);
  } else if (sort === 'desc') {
    results.sort((a, b) => b.price - a.price);
  }

  res.json(results);
});

// GET /snacks/:id - return a single snack by ID
app.get('/snacks/:id', (req, res) => {
  const id = Number(req.params.id);
  const snack = snacks.find(item => item.id === id);
  if (!snack) {
    return res.json({ error: 'Item not found' });
  }
  res.json(snack);
});

// GET /electronics/:id - return a single electronic by ID
app.get('/electronics/:id', (req, res) => {
  const id = Number(req.params.id);
  const electronic = electronics.find(item => item.id === id);
  if (!electronic) {
    return res.json({ error: 'Item not found' });
  }
  res.json(electronic);
});

// TODO Q1: POST /snacks - add a new snack (INSTRUCTOR LED)
app.post('/snacks', (req, res) => {

  // Extract name, price, quantity from req.body
  const { name, price, quantity } = req.body;

  // Validate all three fields are present; if not, return res.status(400).json(...)
  if (!name || !price || !quantity) {
    return res.status(400).json({ error: "All fields (name, price, quantity) are required." });
  }
  // Validate price is a positive number, quantity is a non-negative integer
  if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 0)
     return res.status(400).json({ error: "invalid input"})
  // Generate a new ID (hint: Math.max(...snacks.map(s => s.id)) + 1)
  const newId = snacks.length > 0 ? Math.max(...snacks.map((s) => s.id)) +1 : 1;
  // Create new object, push to snacks array
  const newSnack = { id: newId, name, price, quantity}
  snacks.push(newSnack)
  // Respond with res.status(201).json(newSnack)
  res.status(201).json({ message: "A new snack added successfully"})
});

// TODO Q2: POST /electronics - add a new electronic item (STUDENT DIY)
app.post('/electronics', (req, res) => {
  const {name, price, quantity} = req.body;
  if (!name || !price || !quantity) {
    return res.status(404).json ({error:'All the fields are required to fill in.'})
  }
  if (!Number.isFinite(price) || price<0 ) {
    return res.status(400).json ({ error : "Price must be a positive number"})
  }
  if (!Number.isInteger(quantity) || quantity < 0) {
    return res.status(400).json ({error: " Quantity must be a positive integer"})
  }
  const newEId = electronics.length > 0 ? Math.max(...electronics.map((s) => s.id)) + 1 : 1;
  const newElec = { id : newEId, name, price, quantity};
  electronics.push(newElec);
  res.status(201).json ({message: 'A new electronics successfully created.'})
});

// TODO Q3: DELETE /snacks/:id - delete a snack by ID (INSTRUCTOR LED)
app.delete('/snacks/:id', (req, res) => {
  // Parse id from req.params, convert to Number
  const sId = Number(req.params.id)
  // Find the item (hint: .find())
  const sItem = snacks.find((Snackitem) => Snackitem.id === sId)
  // If not found, return res.status(404).json(...)
  if (!sItem) {
    return res.status(404).json({error:"Item not found."})
  }
  // Remove from array (hint: .filter() and reassign, or .splice())
  snacks = snacks.filter((Snackitem) => Snackitem.id !== sId)
  // Respond with res.status(200).json(deletedItem)
  res.status(200).json ({message: 'Item deleted successfully'})
});

// TODO Q4: DELETE /electronics/:id - delete an electronic item by ID (STUDENT DIY)
app.delete('/electronics/:id', (req, res) => {
  const eId = Number(req.params.id)
  const eItem = electronics.find((elecitem) => elecitem.id === eId)
  if (!eItem) {
    return res.status(404).json ({ error : 'Item not found'})
  }
  electronics = electronics.filter((elecitem) => elecitem.id !== eId)
  res.status(200).json({message : 'Item deleted successfully'})

});

// TODO Q5: PUT /snacks/:id - update a snack by ID (INSTRUCTOR LED)
app.put('/snacks/:id', (req, res) => {
  // Parse id from req.params, convert to Number
  const id = Number(req.params.id)
  // Find the item (hint: .find())
  const FindSnack = snacks.find((snackIt) => snackIt.id === id)
  // If not found, return res.status(404).json(...) 
  if (!FindSnack) {
    return res.status(404).json({error:'Item not found'})  
  }
  // Extract name, price, quantity from req.body
  const {name,price,quantity} = req.body
  // Only update fields that are !== undefined
  if (name !== undefined) {
    FindSnack.name = name;
  }
  // Validate price/quantity before updating; return res.status(400).json(...) if invalid
  if (price !== undefined) {
    if ( !Number.isFinite(price) || price < 0) {
      return res.status(400).json ({ error :'Price must be a positive integar'})
    } else { FindSnack.price = price;  }}

  else if (quantity !== undefined) {
    if (!Number.isInteger(quantity) || quantity < 0) {
      return res.status(400).json({ error: "Quantity must be a non-negative integer." });
    } else {FindSnack.quantity = quantity;}
  } else {
    return res.status(400).json({error:
          "At least one field (name, price, quantity) must be provided for update.",
      });
  }
  // Respond with res.status(200).json(updatedItem)
  res.status(200).json({ message: "Snack updated successfully" });
});

// TODO Q6: PUT /electronics/:id - update an electronic item by ID (STUDENT DIY)
app.put('/electronics/:id', (req, res) => {
  const id = Number(req.params.id)
  const findElec = electronics.find((elecitem) => elecitem.id === id)
  if (!findElec) {
    return res.status(404).json ({error:"Item does not exsist."})
  }
  const {name,price,quantity} = req.body
  if (name !== undefined) {
    findElec.name = name
  }
  
  if (price !== undefined) {
    if (!Number.isFinite(price) || price < 0 ) {
      return res.status(400).json ({error:"Price must be a positive number."})
    } else {
      findElec.price = price}
  }   
  else if (quantity !== undefined) {
    if (!Number.isInteger(quantity) || price < 0) {
      return res.status(400).json ({error:"Quantity must be a positive integer."})
    } else {
      findElec.quantity = quantity}
  }
  else { return res.status(400).json ({error:"At least one field{Name ,Price ,Quantity} must be present to update the item."})}

  res.status(200).json ({message :"Item updated successfully."}) 
  // Same pattern as Q5 but for electronics array
});

// ============================================================
// TODO Q7a: Wrap POST /snacks handler in try-catch (INSTRUCTOR LED)
//   In the catch block: res.status(500).json({ error: err.message })
// ============================================================

// ============================================================
// TODO Q7b: Wrap all other POST, DELETE, PUT handlers in try-catch (STUDENT DIY)
//   In the catch block: res.status(500).json({ error: err.message })
// ============================================================

// ============================================================
// BONUS Q8: Refactor GET routes to also use proper status codes and try-catch
//   200 success, 400 invalid params, 404 not found, 500 in catch
// ============================================================

const PORT = 3000;
const HOST = 'localhost';
app.listen(PORT, HOST, () => {
  console.log(`Server is running on port http://${HOST}:${PORT}`);
});

export default app;
