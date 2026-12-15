import cloudinary from "../config/cloudinary.js";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import userPost from "../model/userPost.js";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API });

export const moderatePost = async ({
  postId,
  img = null,
  content = "",
  public_id = "",
}) => {
  try {
    let input = [
      {
        type: "text",
        text: `Moderate this student social app post.

                BLOCK images containing nudity, exposed intimate body parts,
                underwear, lingerie, bikinis, swimwear, shirtless people,
                sexual content, or highly revealing clothing.

                BLOCK text containing explicit sexual content, sexual harassment,
                threats, targeted abuse, hate speech, or scams.

                ALLOW normal conversations, fully clothed people, sports,
                fitness, educational content, and professional discussions.

                Evaluate image and text independently.
                BLOCK if either violates these rules.
                When uncertain, BLOCK.

                POST TEXT: ${JSON.stringify(content)}

                Return ONLY valid JSON:
                {"flag":boolean,"action":"ALLOW"|"BLOCK","reason": (6-7 words)string|null}
              `,
      },
    ];

    if (img?.buffer) {
      input.push({
        type: "image",
        data: img.buffer.toString("base64"),
        mime_type: img.mimetype,
      });
    }

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input,
    });

    const jsonMatch = interaction.output_text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("Invalid AI moderation response");
    }

    const AI_response = JSON.parse(jsonMatch[0]);
    console.log(AI_response);

    if (AI_response.flag !== false || AI_response.action !== "ALLOW") {
      if (public_id !== "") {
        await cloudinary.uploader.destroy(public_id, { invalidate: true });
      }
      await userPost.findByIdAndDelete(postId);
      return AI_response;
    }

    await userPost.findByIdAndUpdate(postId, { moderationStatus: "approved" });

    return AI_response;
  } catch (error) {
    console.error("Post Moderation Error:", error);
    throw error;
  }
};
