const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Enable CORS for all origins
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Handle preflight requests
app.options('*', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.status(204).end();
});

// Proxy Alfresco API calls
app.use('/alfresco', createProxyMiddleware({
  target: 'https://alfresco-demo.crestsolution.com:8080',
  changeOrigin: true,
  secure: false
}));

// Proxy Auth calls
app.use('/auth', createProxyMiddleware({
  target: 'https://alfresco-demo.crestsolution.com:8080',
  changeOrigin: true,
  secure: false
}));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

const PORT = process.env.PORT || 8084;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Proxy server running on port ${PORT}`);
  console.log(`📋 Alfresco API: https://alfresco-demo.crestsolution.com:8080`);
});