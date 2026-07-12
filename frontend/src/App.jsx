import { useState } from 'react';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a PDF file first.');
      return;
    }
    
    if (file.type !== 'application/pdf') {
      setMessage('Only PDF files are allowed.');
      return;
    }

    const formData = new FormData();
    formData.append('pdf', file);

    try {
      const response = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setMessage('File uploaded successfully!');
      } else {
        setMessage('File upload failed.');
      }
    } catch (error) {
      setMessage('Error uploading file.');
    }
  };

  return (
    <div className="container">
      <h1>Upload PDF Document</h1>
      <div className="upload-box">
        <input 
          type="file" 
          accept="application/pdf" 
          onChange={handleFileChange} 
        />
        <button onClick={handleUpload}>Upload</button>
      </div>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
