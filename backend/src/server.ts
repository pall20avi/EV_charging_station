import express from 'express';
import cors from 'cors';
import { connectDB } from './db';
import {
  getAllStations,
  addStation,
  updateStation,
  deleteStation
} from './stations';

const app = express();
const PORT = 3001;


app.use(cors());
app.use(express.json());


// GET 
app.get('/api/stations', async (req, res) => {
  try {
    const stations = await getAllStations();
    res.json(stations);
  } catch (error) {
    console.error('❌ GET /api/stations error:', error);
    res.status(500).json({ error: 'Failed to get stations' });
  }
});

// CREATE 
app.post('/api/stations', async (req, res) => {
  try {
    const newStation = await addStation(req.body);
    res.status(201).json(newStation);
  } catch (error) {
    console.error('❌ POST /api/stations error:', error);
    res.status(500).json({ error: 'Failed to create station' });
  }
});

// UPDATE 
app.put('/api/stations/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid station ID' });
    }

    const updatedStation = await updateStation(id, req.body);
    res.json(updatedStation);
  } catch (error: any) {
    console.error('❌ PUT /api/stations/:id error:', error);

    if (error.message === 'Station not found') {
      res.status(404).json({ error: 'Station not found' });
    } else {
      res.status(500).json({ error: 'Failed to update station' });
    }
  }
});

// DELETE 
app.delete('/api/stations/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid station ID' });
    }

    const deleted = await deleteStation(id);

    if (deleted) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Station not found' });
    }
  } catch (error) {
    console.error('❌ DELETE /api/stations/:id error:', error);
    res.status(500).json({ error: 'Failed to delete station' });
  }
});


const startServer = async () => {
  try {
    console.log('🔄 Connecting to database...');
    await connectDB(); 
    console.log('✅ Database connected successfully');

    app.listen(PORT, () => {
      console.log(`Server start`);
      console.log(`${PORT}`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();


