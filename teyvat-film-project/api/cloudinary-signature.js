const crypto = require("crypto");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // TODO: Before enabling uploads, verify the caller's Supabase access token
  // and confirm the user is authorized for the requested upload purpose.
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(503).json({ error: "Cloudinary server configuration is incomplete." });
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "teyvat-film-project";
  const params = `folder=${folder}&timestamp=${timestamp}`;
  const signature = crypto.createHash("sha1")
    .update(params + CLOUDINARY_API_SECRET)
    .digest("hex");

  return res.status(200).json({
    cloudName: CLOUDINARY_CLOUD_NAME,
    apiKey: CLOUDINARY_API_KEY,
    timestamp,
    folder,
    signature
  });
};
