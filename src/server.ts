import { app } from './app';
import { EnvVar, getEnv } from './utils/env.util';

const port = Number(getEnv(EnvVar.PORT));

app.listen(port, () => {
    console.log(`Quotes API listening on http://localhost:${port}`);
});
