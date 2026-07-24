const { Sequelize } = require('sequelize');

let sequelize;

const dbHost = process.env.DB_HOST;
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbName = process.env.DB_NAME || 'leaddesk_mini';
const dbPort = process.env.DB_PORT || 3306;

if (dbHost && dbHost.trim() !== '') {
  console.log(`🔌 Initializing MySQL connection to database "${dbName}" at ${dbHost}:${dbPort}...`);
  sequelize = new Sequelize(dbName, dbUser, dbPassword, {
    host: dbHost,
    port: dbPort,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  });
} else {
  console.log('⚡ DB_HOST not provided. Initializing SQLite database instance for local dev...');
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: ':memory:',
    logging: false,
  });
}

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(`✅ Database Connected successfully via ${sequelize.getDialect().toUpperCase()}`);
    // Sync models to table schema
    await sequelize.sync({ alter: true });
    console.log('✅ Sequelize Models Synchronized');
  } catch (error) {
    console.error(`❌ Database connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
