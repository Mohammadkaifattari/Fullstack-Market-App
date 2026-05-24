const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper function to read data from JSON files
const readData = (filename) => {
  const filePath = path.join(__dirname, 'data', `${filename}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const fileData = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(fileData);
};

// Helper function to write data to JSON files
const writeData = (filename, data) => {
  const filePath = path.join(__dirname, 'data', `${filename}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
};

// --- AUTH ROUTES ---
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const users = readData('users') || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64');
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  const users = readData('users') || [];

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const newUser = { id: `u${Date.now()}`, name, email, password, role: 'user' };
  users.push(newUser);
  writeData('users', users);

  const token = Buffer.from(JSON.stringify({ id: newUser.id, email: newUser.email })).toString('base64');
  res.status(201).json({ token, user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role } });
});

// --- CAMPAIGNS ROUTES ---
app.get('/api/campaigns', (req, res) => {
  const campaigns = readData('campaigns') || [];
  res.json(campaigns);
});

app.post('/api/campaigns', (req, res) => {
  const campaigns = readData('campaigns') || [];
  const newCampaign = { id: `c${Date.now()}`, ...req.body };
  campaigns.push(newCampaign);
  writeData('campaigns', campaigns);
  res.status(201).json(newCampaign);
});

app.put('/api/campaigns/:id', (req, res) => {
  const campaigns = readData('campaigns') || [];
  const index = campaigns.findIndex(c => c.id === req.params.id);
  if (index !== -1) {
    campaigns[index] = { ...campaigns[index], ...req.body };
    writeData('campaigns', campaigns);
    res.json(campaigns[index]);
  } else {
    res.status(404).json({ message: 'Campaign not found' });
  }
});

app.delete('/api/campaigns/:id', (req, res) => {
  let campaigns = readData('campaigns') || [];
  const initialLength = campaigns.length;
  campaigns = campaigns.filter(c => c.id !== req.params.id);

  if (campaigns.length < initialLength) {
    writeData('campaigns', campaigns);
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Campaign not found' });
  }
});

// --- ANALYTICS ROUTES ---
app.get('/api/analytics', (req, res) => {
  const analytics = readData('analytics');
  if (analytics) {
    res.json(analytics);
  } else {
    res.status(404).json({ message: 'Analytics data not found' });
  }
});

// --- LEADS ROUTES ---
app.get('/api/leads', (req, res) => {
  const leads = readData('leads') || [];
  res.json(leads);
});

// --- AI INSIGHTS ROUTES ---
app.get('/api/ai-insights', (req, res) => {
  const insights = readData('ai-insights') || [];
  res.json(insights);
});

// --- PRODUCTS ROUTES ---
app.get('/api/products', (req, res) => {
  let products = readData('products') || [];
  const { q, limit = '12', skip = '0' } = req.query;
  const limitNum = parseInt(limit, 10);
  const skipNum = parseInt(skip, 10);

  if (q) {
    const query = q.toLowerCase();
    products = products.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      (p.brand && p.brand.toLowerCase().includes(query))
    );
  }

  const total = products.length;
  const paginated = products.slice(skipNum, skipNum + limitNum);

  res.json({ products: paginated, total, skip: skipNum, limit: limitNum });
});

app.get('/api/products/:id', (req, res) => {
  const products = readData('products') || [];
  const product = products.find(p => p.id === parseInt(req.params.id, 10));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const products = readData('products') || [];
  const newProduct = { id: Date.now(), ...req.body };
  products.push(newProduct);
  writeData('products', products);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const products = readData('products') || [];
  const index = products.findIndex(p => p.id === parseInt(req.params.id, 10));
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    writeData('products', products);
    res.json(products[index]);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  let products = readData('products') || [];
  const initialLength = products.length;
  products = products.filter(p => p.id !== parseInt(req.params.id, 10));
  if (products.length < initialLength) {
    writeData('products', products);
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});