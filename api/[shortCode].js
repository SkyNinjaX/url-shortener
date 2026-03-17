const { connectToDatabase } = require('../db');

module.exports = async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Extract shortCode from URL path (e.g., /abc123 -> abc123)
  const shortCode = req.query.shortCode || req.url.replace(/^\/|\/$/g, '').split('/').pop();

  if (!shortCode || shortCode === 'api') {
    return res.status(404).json({ error: 'Not found' });
  }

  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('urls');

    // Find the URL
    const urlDoc = await collection.findOne({ short_code: shortCode });

    if (!urlDoc) {
      return res.status(404).json({ error: 'URL not found' });
    }

    // Increment click count
    await collection.updateOne(
      { _id: urlDoc._id },
      { $inc: { clicks: 1 } }
    );

    // Redirect to original URL
    res.redirect(urlDoc.original_url);
  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Failed to redirect' });
  }
};
