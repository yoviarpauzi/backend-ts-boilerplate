import app from "./src/configs/server";
import router from "./src/routes";
import { APP_PORT } from "./src/utils/environments";

app.use(router);

app.listen(APP_PORT, () => {
  console.log(`Server is running on port ${APP_PORT}`);
});
