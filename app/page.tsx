"use client";
import { useState } from "react";
import { parsePdfAction } from "./actions";

export default function Home() {
  const [extractedText, setExtractedText] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleUpload(e) {//input:onChange
    const file = e.target.files?.[0];//does the ? represent a error handling method?
    if (!file) return;
//after cheking that the file is okay start processing the file
    setIsPending(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const result = await parsePdfAction(formData);
      if (result.error) {
        alert(result.error);
      } else {
        setExtractedText(result.text);
      }
    } catch (err) {
      alert("Something went wrong!");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>PDF Text Extractor</h2>
      
      <div style={{ marginBottom: '1rem' }}>
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleUpload} 
          disabled={isPending}
        />
      </div>

      {isPending && <p>Parsing PDF... please wait.</p>}

      {extractedText && (
        <section style={{ marginTop: '2rem' }}>
          <h3>Result:</h3>
          <div style={{ 
            background: '#f4f4f4', 
            padding: '1rem', 
            whiteSpace: 'pre-wrap',
            borderRadius: '8px',
            maxHeight: '400px',
            overflowY: 'auto'
          }}>
            {extractedText}
          </div>
        </section>
      )}
    </main>
  );
}
