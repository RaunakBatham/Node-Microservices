import { Sequelize } from "sequelize";
import { SequelizeStorage, Umzug } from "umzug";

export const sequelize = new Sequelize({ dialect: 'sqlite', logging: false });

export async function connectDatabase() {
    try {
        await sequelize.authenticate();
        console.log('Database connection has been established successfully.');
        return sequelize;
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        throw error;
    }
}

export async function runMigrations(sequelize: Sequelize) {
    try {
        const umzug = new Umzug({
            migrations: {
                glob: 'migrations/*.js',
            },
            storage: new SequelizeStorage({ sequelize }),
            context: sequelize.getQueryInterface(),
            logger: console,
        });
        await umzug.up();
        console.log('Migrations have been successfully executed.');
    } catch (error) {
        console.error('Error running migrations:', error);
        throw error;
    }

    try {
        const umzug = new Umzug({
            migrations: {
                glob: 'seeders/*.js',
            },
            storage: new SequelizeStorage({ sequelize }),
            context: sequelize.getQueryInterface(),
            logger: console,
        });
        await umzug.up();
        console.log('Seeders have been successfully executed.');
    } catch (error) {
        console.error('Error running seeders:', error);
        throw error;
    }
}