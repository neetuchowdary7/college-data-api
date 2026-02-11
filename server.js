import express from 'express';
import fs from 'fs/promises';

const app = express();
const PORT = 3000;

app.get('/data', async (req, res) => {
  try {
    const data = await fs.readFile('data.json', 'utf-8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ message: "Error reading data file" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
