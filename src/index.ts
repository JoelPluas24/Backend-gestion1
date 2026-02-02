import { AppDataSource } from './database';
import { config } from './config';
import app from './server/app';
import { ERR, INFO } from './utils/customLogs';
import { initialData } from './database/initialData';

async function main() {
  try {
    await AppDataSource.initialize();
    await initialData(AppDataSource);
    app.listen(config.server.port, () => {
      console.log(
        INFO,
        `Server is running at http://localhost:${config.server.port}`,
      );
    });
  } catch (e: unknown) {
    console.log(ERR, String(e));
  }
}

main();
