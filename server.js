import express from "express";
import { RtcTokenBuilder, RtcRole } from "agora-access-token";

const app = express();

const APP_ID = process.env.APP_ID;
const APP_CERT = process.env.APP_CERT;

app.get("/", (req, res) => {
  res.send("AGORA TOKEN SERVER WORKING");
});

app.get("/rtcToken", (req, res) => {
  const channelName = req.query.channel;
  const uid = req.query.uid || 0;
  const role = RtcRole.PUBLISHER;
  const expireTime = 3600;
  
  const currentTime = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTime + expireTime;

  const token = RtcTokenBuilder.buildTokenWithUid(APP_ID, APP_CERT, channelName, uid, role, privilegeExpiredTs);

  return res.json({ token });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Server running on port:", port);
});