const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Custom middleware for authentication
server.use(middlewares);
server.use(jsonServer.bodyParser);

// Mock authentication endpoint
server.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Simple mock authentication
  if (email === 'admin@taskboard.com' && password === 'password123') {
    res.json({
      token: 'mock-jwt-token-12345',
      user: {
        id: 1,
        email: 'admin@taskboard.com',
        name: 'Admin User'
      }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Add delay to simulate network requests
server.use((req, res, next) => {
  setTimeout(next, 500);
});

server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Mock API server is running on port ${PORT}`);
});
