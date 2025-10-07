import './express-types';
import { createServer } from './createServer';

const app = createServer();
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});