import { registerAs } from "@nestjs/config";
import { Logger } from "@nestjs/common";

export default registerAs("google", () => {
  const google = {
    googleClientId: process.env.GOOGLE_CLIENT_ID,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
    googleWatchSecret: process.env.GOOGLE_WATCH_SECRET,
    webhookUrl: process.env.WEBHOOK_URL,
  };

  Logger.log(`GOOGLE CONFIG:
TYPE OF Google Client Id: ${typeof google.googleClientId}
TYPE OF Google Client Secret: ${typeof google.googleClientSecret}
TYPE OF Google Watch Secret: ${typeof google.googleWatchSecret}
    `);

  return google;
});
