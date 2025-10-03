import React, { useState } from "react";
import { ReactReader } from "react-reader";
import AudioReader from "./AudioReader";

function App() {
  const [location, setLocation] = useState<string | number>(0);
  const [fileUrl, setFileUrl] = useState<string | ArrayBuffer | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFileUrl(event.target.result); // ArrayBuffer
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Dummy text for testing AudioReader
  const sampleText =
    "This is a test of the audio reader component. Soon this will read actual EPUB content.";


  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
       <AudioReader text={sampleText} />
      <input type="file" accept=".epub" onChange={handleFileUpload} />
      <div style={{ flex: 1, position: "relative", width: "100vw" }}>
        {fileUrl && (
          <ReactReader
            url={fileUrl}
            location={location}
            locationChanged={(epubcfi: string) => setLocation(epubcfi)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
