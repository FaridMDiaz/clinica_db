const app = require('./app');
const sequelize = require('./src/config/db');

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
    .then(() => {
        console.log('Database connected...');
        return sequelize.sync();
    })
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
    });
startServer();

async function startServer() {
    try {
        
    } catch (error) {
        console.error('Error starting server:', error);
    }
};
