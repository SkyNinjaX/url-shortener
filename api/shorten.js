const { nanoid } = require('nanoid');
const { connectToDatabase } = require('../db');

module.exports = async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  // Basic URL validation
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('urls');

    // Generate short code
    const shortCode = nanoid(6);

    // Insert into database
    await collection.insertOne({
      original_url: url,
      short_code: shortCode,
      clicks: 0,
      created_at: new Date()
    });

    const protocol = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers.host;
    const shortUrl = `${protocol}://${host}/${shortCode}`;

    res.status(200).json({
      shortCode,
      shortUrl,
      originalUrl: url
    });
  } catch (error) {
    console.error('Error shortening URL:', error);
    res.status(500).json({ error: 'Failed to shorten URL' });
  }
};
