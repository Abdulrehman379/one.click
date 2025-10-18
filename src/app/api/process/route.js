import { NextResponse } from "next/server";
import formidable from "formidable";
import fs from "fs";
import path from "path";
import ffmpeg from "fluent-ffmpeg";

// Force Node.js runtime (zaroori hai)
export const runtime = "nodejs";

// Next.js config (disable default body parsing)
export const config = {
  api: { bodyParser: false },
};

export async function POST(req) {
  const uploadDir = path.join(process.cwd(), "public/uploads");
  const processedDir = path.join(process.cwd(), "public/processed");

  // Folders auto create ho jayein agar nahi hain
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
  if (!fs.existsSync(processedDir)) fs.mkdirSync(processedDir, { recursive: true });

  // File form parser
  const form = formidable({ multiples: false, uploadDir, keepExtensions: true });

  return new Promise((resolve) => {
    form.parse(req, async (err, fields, files) => {
      if (err) {
        console.error("❌ Upload error:", err);
        return resolve(NextResponse.json({ success: false, error: "Upload failed" }));
      }

      const file = Array.isArray(files.video) ? files.video[0] : files.video;
      if (!file || !file.filepath) {
        return resolve(NextResponse.json({ success: false, error: "No video uploaded" }));
      }

      const inputPath = file.filepath;
      const outputFile = `${Date.now()}_enhanced.mp4`;
      const outputPath = path.join(processedDir, outputFile);

      try {
        // 🎬 Automatic Editing
        await new Promise((res, rej) => {
          ffmpeg(inputPath)
            .videoFilters([
              // Cinematic color tone
              "eq=contrast=1.25:brightness=0.03:saturation=1.3:gamma=1.05",
              // Slow motion + smooth frame interpolation
              "minterpolate='fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1'",
              // Slight sharpening for crisp output
              "unsharp=5:5:0.8:5:5:0.8",
              // Vignette for cinematic edge tone
              "vignette=PI/6",
            ])
            .videoCodec("libx264")
            .audioCodec("aac")
            .outputOptions(["-preset fast", "-crf 18"])
            .on("start", (cmd) => console.log("🎥 FFmpeg started:", cmd))
            .on("progress", (p) => console.log(`⏳ Processing: ${p.percent?.toFixed(2)}%`))
            .on("end", () => {
              console.log("✅ Video processing complete!");
              res();
            })
            .on("error", (e) => {
              console.error("💥 FFmpeg error:", e.message);
              rej(e);
            })
            .save(outputPath);
        });

        // Delete original uploaded video to save space
        fs.unlinkSync(inputPath);

        // Success response
        resolve(
          NextResponse.json({
            success: true,
            message: "Video edited successfully",
            url: `/processed/${outputFile}`,
          })
        );
      } catch (error) {
        console.error("❌ Processing error:", error);
        resolve(NextResponse.json({ success: false, error: error.message }));
      }
    });
  });
}
