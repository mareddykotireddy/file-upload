import React, { useState, useRef } from 'react';
import './App.css';

// Upload icon component
const Upload = ({ style }) => (
  <svg style={style} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
  </svg>
);

function App() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (files) => {
    const audioFiles = Array.from(files).filter(file => 
      file.type.startsWith('audio/') || 
      ['.mp3', '.wav', '.m4a', '.aac', '.ogg', '.flac'].some(ext => 
        file.name.toLowerCase().endsWith(ext)
      )
    );
    
    if (audioFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...audioFiles]);
    } else {
      alert('Please select only audio files');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e) => {
    handleFileSelect(e.target.files);
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="App">
      <div style={{ 
        minHeight: "100vh", 
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <h1 style={{ color: "white", marginBottom: "32px", textAlign: "center" }}>
          Audio File Upload
        </h1>
        
        {/* Upload Area */}
        <div
          style={{
            border: `2px dashed ${isDragOver ? 'white' : 'rgba(255, 255, 255, 0.5)'}`,
            borderRadius: "12px",
            padding: "40px",
            backgroundColor: isDragOver ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.05)",
            cursor: "pointer",
            transition: "all 0.3s ease",
            maxWidth: "500px",
            width: "100%",
            textAlign: "center"
          }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={handleClick}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
            <Upload style={{ width: "32px", height: "32px", color: "rgba(255, 255, 255, 0.5)" }} />
            <div style={{ textAlign: "center" }}>
              <p style={{ fontWeight: "600", color: "white", margin: "0 0 4px 0", fontSize: "14px" }}>
                Upload audio files
              </p>
              <p style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "12px", margin: "0" }}>
                Drag and drop multiple files or click to browse
              </p>
              <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "11px", margin: "8px 0 0 0" }}>
                Supports: MP3, WAV, M4A, AAC, OGG, FLAC
              </p>
            </div>
          </div>
        </div>

        {/* Hidden file input optimized for mobile/iPhone */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="audio/*,audio/mpeg,audio/wav,audio/mp4,audio/aac,audio/ogg,audio/flac,.mp3,.wav,.m4a,.aac,.ogg,.flac"
          style={{ display: "none" }}
          onChange={handleFileInputChange}
        />

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <div style={{ 
            marginTop: "32px", 
            width: "100%", 
            maxWidth: "500px",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderRadius: "12px",
            padding: "20px"
          }}>
            <h3 style={{ color: "white", marginBottom: "16px", fontSize: "16px" }}>
              Uploaded Files ({uploadedFiles.length})
            </h3>
            {uploadedFiles.map((file, index) => (
              <div key={index} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                marginBottom: "8px"
              }}>
                <div style={{ flex: 1 }}>
                  <p style={{ color: "white", margin: "0", fontSize: "14px", fontWeight: "500" }}>
                    {file.name}
                  </p>
                  <p style={{ color: "rgba(255, 255, 255, 0.7)", margin: "4px 0 0 0", fontSize: "12px" }}>
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(index);
                  }}
                  style={{
                    background: "rgba(255, 255, 255, 0.2)",
                    border: "none",
                    borderRadius: "4px",
                    color: "white",
                    padding: "4px 8px",
                    cursor: "pointer",
                    fontSize: "12px"
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
