const app = require('./app');
const { initDB } = require('./config/database');

const PORT = process.env.PORT || 3000;

// Initialize Database
try {
    initDB();
    console.log('Database initialized successfully');
} catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
}

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
