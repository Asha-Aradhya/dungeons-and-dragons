import express from 'express';
import cors from 'cors';
import { partiesRouter } from './routes/parties';
import { encountersRouter } from './routes/encounters';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/parties', partiesRouter);
app.use('/encounters', encountersRouter);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
