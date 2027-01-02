import { createHash } from "node:crypto";

export type Folder = "events" | "projects";
export type Uploaded = { url: string; width: number; height: number; sizeBytes: number };
export type Upload = (file: Buffer, folder: Folder) => Promise<Uploaded>;

/** Signed upload over HTTPS. Cloudinary shrinks the image to fit 1400px before storing it. */
export function cloudinaryUploader(options: { cloudName: string; apiKey: string; apiSecret: string }): Upload {
  return async (file, folder) => {
    const signed = {
      folder: `csec/${folder}`,
      timestamp: String(Math.floor(Date.now() / 1000)),
      transformation: "c_limit,h_1400,w_1400",
    };
    // Parameters are already in the alphabetical order the signature requires.
    const toSign = Object.entries(signed).map(([key, value]) => `${key}=${value}`).join("&");

    const form = new FormData();
    form.set("file", new Blob([new Uint8Array(file)]));
    form.set("api_key", options.apiKey);
    form.set("signature", createHash("sha1").update(toSign + options.apiSecret).digest("hex"));
    for (const [key, value] of Object.entries(signed)) form.set(key, value);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${options.cloudName}/image/upload`, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) throw new Error(`Cloudinary responded with ${res.status}`);

    const data = (await res.json()) as { secure_url: string; width: number; height: number; bytes: number };
    return { url: data.secure_url, width: data.width, height: data.height, sizeBytes: data.bytes };
  };
}
