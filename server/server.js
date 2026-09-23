// Local development server only — not used by Vercel
import app from '../api/index.js';

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API health: http://localhost:${PORT}/api/health\n`);
});
