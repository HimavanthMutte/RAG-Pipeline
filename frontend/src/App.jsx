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
      setMessage('Please select a file first.');
      return;
    }
    
    const isDocx = file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.name.endsWith('.docx');
    if (file.type !== 'application/pdf' && !isDocx) {
      setMessage('Only PDF and DOCX files are allowed.');
      return;
    }

    const formData = new FormData();
    const fieldName = file.type === 'application/pdf' ? 'pdf' : 'docx';
    formData.append(fieldName, file);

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
      <h1>Upload PDF or DOCX Document</h1>
      <div className="upload-box">
        <input 
          type="file" 
          accept="application/pdf,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
          onChange={handleFileChange} 
        />
        <button onClick={handleUpload}>Upload</button>
      </div>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
