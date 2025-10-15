import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const DocumentUploader = ({ doc, onUpload, onConfirm }) => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState(doc.status || 'pending');
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setUploading(true);
    setStatus('uploading');

    // Simulate upload and AI classification
    setTimeout(() => {
      setStatus('classifying');
      setTimeout(() => {
        const suggestions = {
          'deed': 'Property Deed (Nota Simple)',
          'energy_cert': 'Energy Performance Certificate',
          'insurance': 'Building Insurance Policy',
          'ibi': 'IBI Tax Receipt'
        };
        setAiSuggestion(suggestions[doc.type] || doc.title);
        setStatus('confirming');
        setUploading(false);
      }, 1500);
    }, 1000);
  };

  const handleConfirm = () => {
    setStatus('processing');
    onConfirm(doc.id);
  };

  const statusIcons = {
    'pending': '⏳',
    'uploading': '⬆️',
    'classifying': '🤖',
    'confirming': '❓',
    'processing': '⚙️',
    'verified': '✅'
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h4 className="font-bold text-gray-800 flex items-center gap-2">
            <span>{statusIcons[status]}</span>
            {doc.title}
          </h4>
          <p className="text-sm text-gray-500 mt-1">
            {file ? file.name : doc.description}
          </p>
        </div>
        
        <div className="ml-4">
          {status === 'pending' && (
            <label className="cursor-pointer">
              <input 
                type="file" 
                onChange={handleFileChange} 
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
              />
              <div className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                Upload
              </div>
            </label>
          )}
          
          {status === 'uploading' && (
            <div className="text-blue-600 font-semibold">Uploading...</div>
          )}
          
          {status === 'classifying' && (
            <div className="text-purple-600 font-semibold">AI analyzing...</div>
          )}
          
          {status !== 'pending' && status !== 'uploading' && status !== 'classifying' && (
            <span className={`px-3 py-1 rounded-full text-sm font-bold ${
              status === 'verified' ? 'bg-green-100 text-green-700' : 
              status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          )}
        </div>
      </div>

      {status === 'confirming' && aiSuggestion && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">AI Suggestion:</span> This appears to be a <strong>{aiSuggestion}</strong>. Is that correct?
          </p>
          <div className="mt-2 flex gap-2">
            <Button 
              onClick={handleConfirm}
              className="bg-blue-600 text-white font-semibold px-4 py-1 rounded text-sm hover:bg-blue-700"
            >
              ✓ Confirm
            </Button>
            <Button 
              onClick={() => setStatus('pending')}
              className="bg-gray-200 text-gray-700 font-semibold px-4 py-1 rounded text-sm hover:bg-gray-300"
            >
              ✗ Upload Different File
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

const PropertyListingStep4 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState([
    {
      id: 1,
      title: 'Property Deed (Nota Simple)',
      type: 'deed',
      description: 'Official property ownership document',
      status: 'pending',
      required: true
    },
    {
      id: 2,
      title: 'Energy Performance Certificate',
      type: 'energy_cert',
      description: 'Valid energy efficiency certificate',
      status: 'pending',
      required: true
    },
    {
      id: 3,
      title: 'Building Insurance',
      type: 'insurance',
      description: 'Current building insurance policy',
      status: 'pending',
      required: false
    },
    {
      id: 4,
      title: 'IBI Tax Receipt',
      type: 'ibi',
      description: 'Latest property tax payment receipt',
      status: 'pending',
      required: false
    }
  ]);

  useEffect(() => {
    const draft = sessionStorage.getItem('propertyDraft');
    if (!draft) {
      navigate('/property/new/details');
    }
  }, [navigate]);

  const handleDocumentConfirm = (docId) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === docId ? { ...doc, status: 'processing' } : doc
      )
    );
  };

  const canProceed = documents
    .filter(doc => doc.required)
    .every(doc => ['processing', 'verified'].includes(doc.status));

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      const draft = JSON.parse(sessionStorage.getItem('propertyDraft'));
      sessionStorage.setItem('propertyDraft', JSON.stringify({
        ...draft,
        documents: documents
      }));
      setLoading(false);
      navigate('/property/new/review');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 4 of 5: Property Documents</p>
            <p className="text-sm text-gray-500">80% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '80%' }}></div>
          </div>
        </div>

        <Card className="p-8 mb-6">
          <h1 className="text-3xl font-bold mb-2">Upload Property Documents</h1>
          <p className="text-gray-600 mb-2">
            Upload essential documents to verify your property and increase trust
          </p>
          <p className="text-sm text-gray-500">
            <span className="text-red-500">*</span> indicates required documents
          </p>
        </Card>

        {/* Documents List */}
        <div className="space-y-4 mb-8">
          {documents.map(doc => (
            <DocumentUploader
              key={doc.id}
              doc={doc}
              onUpload={(file) => console.log('Upload:', file)}
              onConfirm={handleDocumentConfirm}
            />
          ))}
        </div>

        {/* AI Info Box */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
          <div className="flex items-start">
            <span className="text-3xl mr-4">🤖</span>
            <div>
              <h3 className="font-bold text-lg text-purple-900 mb-2">
                AI-Powered Document Verification
              </h3>
              <p className="text-purple-800">
                Our advanced AI automatically classifies and verifies your documents. 
                It extracts key information and checks for authenticity, saving you time 
                and ensuring your property listing is complete and trustworthy.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="text-2xl mb-1">⚡</div>
                  <p className="text-sm font-semibold text-gray-700">Instant Analysis</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="text-2xl mb-1">🔒</div>
                  <p className="text-sm font-semibold text-gray-700">Secure Storage</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="text-2xl mb-1">✓</div>
                  <p className="text-sm font-semibold text-gray-700">Auto-Verification</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            onClick={() => navigate('/property/new/features')}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg"
          >
            ← Back
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || !canProceed}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:bg-gray-400"
          >
            {loading ? 'Saving...' : 'Next: Review & Publish →'}
          </Button>
        </div>

        {!canProceed && (
          <p className="text-center text-red-500 text-sm mt-4">
            Please upload all required documents to continue
          </p>
        )}
      </div>
    </div>
  );
};

export default PropertyListingStep4;
