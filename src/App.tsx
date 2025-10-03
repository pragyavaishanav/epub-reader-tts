import React, { useState } from "react";
import { ReactReader } from "react-reader";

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

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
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
