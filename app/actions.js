"use server";
import { PDFParse } from 'pdf-parse';

export async function parsePdfAction(formData) {
  const file = formData.get("file");
  if (!file) throw new Error("No file uploaded");

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // v2 uses the class-based approach
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();

      //lets do some text filtering here
      
    
    // Always destroy the parser to free up memory
    await parser.destroy();
    
    return { text: result.text };
  } catch (error) {
    console.error("PDF Parse Error:", error);
    return { error: "Failed to extract text from PDF" };
  }
}
