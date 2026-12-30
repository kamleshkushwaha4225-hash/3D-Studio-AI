const FIREBASE_PROJECT_ID = "gen-lang-client-0051730012";
const FIREBASE_WEB_API_KEY = "AIzaSyD0inGu1_Sw0MxWskZo1BMqbLIapCseTvA";
const CLOUDFLARE_MODEL = "@cf/black-forest-labs/flux-1-schnell";

function doGet() {
  return json_({ ok: true, service: "3D Studio AI backend" });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!body.idToken || !body.prompt) throw new Error("Login token aur prompt zaroori hain.");
    const user = verifyFirebaseIdToken_(body.idToken);
    const imageDataUrl = createImage_(String(body.prompt).trim().slice(0, 1500));
    return json_({ success: true, imageDataUrl: imageDataUrl, userId: user.localId });
  } catch (err) {
    return json_({ success: false, error: String(err.message || err) });
  }
}

function verifyFirebaseIdToken_(idToken) {
  const url = "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" +
    encodeURIComponent(FIREBASE_WEB_API_KEY);
  const res = UrlFetchApp.fetch(url, {
    method: "post", contentType: "application/json",
    payload: JSON.stringify({ idToken: idToken }), muteHttpExceptions: true
  });
  const data = JSON.parse(res.getContentText() || "{}");
  if (res.getResponseCode() !== 200 || !data.users || !data.users.length) {
    throw new Error("Firebase login token invalid ya expired hai.");
  }
  const u = data.users[0];
  if (u.localId == null) throw new Error("Firebase user verify nahi hua.");
  return u;
}

function createImage_(prompt) {
  const p = PropertiesService.getScriptProperties();
  const account = p.getProperty("CLOUDFLARE_ACCOUNT_ID");
  const token = p.getProperty("CLOUDFLARE_API_TOKEN");
  if (!account || !token) throw new Error("Cloudflare Script Properties missing hain.");
  const url = "https://api.cloudflare.com/client/v4/accounts/" + account +
    "/ai/run/" + CLOUDFLARE_MODEL;
  const res = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + token },
    payload: JSON.stringify({ prompt: prompt, steps: 4 }),
    muteHttpExceptions: true
  });
  if (res.getResponseCode() < 200 || res.getResponseCode() >= 300) {
    throw new Error("Cloudflare API " + res.getResponseCode() + ": " +
      res.getContentText().slice(0, 600));
  }
  const h = res.getHeaders();
  const ct = String(h["Content-Type"] || h["content-type"] || "");
  if (ct.indexOf("application/json") >= 0) {
    const j = JSON.parse(res.getContentText());
    if (!j.success || !j.result || !j.result.image) {
      throw new Error("Cloudflare image response invalid: " + JSON.stringify(j.errors || j).slice(0, 500));
    }
    return "data:image/jpeg;base64," + j.result.image;
  }
  return "data:image/jpeg;base64," + Utilities.base64Encode(res.getContent());
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
