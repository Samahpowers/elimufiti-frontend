import React, { useState } from 'react';
import { X, Download, FileText, AlertCircle, Star } from 'lucide-react';

export default function DownloadModal({ 
  isOpen, 
  onClose, 
  resource, 
  user, 
  onDownload, 
  onSubscribe 
}) {
  const [selectedFiles, setSelectedFiles] = useState([]);

  if (!isOpen || !resource) return null;

  const handleFileToggle = (fileIndex) => {
    setSelectedFiles(prev => 
      prev.includes(fileIndex)
        ? prev.filter(i => i !== fileIndex)
        : [...prev, fileIndex]
    );
  };

  const handleSelectAll = () => {
    if (selectedFiles.length === resource.files.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(resource.files.map((_, index) => index));
    }
  };

  const handleDownload = () => {
    const filesToDownload = selectedFiles.length > 0 
      ? resource.files.filter((_, index) => selectedFiles.includes(index))
      : resource.files;
    
    onDownload(resource, filesToDownload);
    onClose();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileTypeLabel = (type) => {
    switch (type) {
      case 'question_paper':
        return 'Question Paper';
      case 'marking_scheme':
        return 'Marking Scheme';
      case 'answer_sheet':
        return 'Answer Sheet';
      case 'rubric':
        return 'Rubric';
      case 'main_file':
        return 'Main File';
      default:
        return 'File';
    }
  };

  const totalSize = resource.files
    .filter((_, index) => selectedFiles.length === 0 || selectedFiles.includes(index))
    .reduce((sum, file) => sum + file.size, 0);

  const canDownload = !resource.is_premium || (user && user.subscription === 'premium');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <FileText className="h-6 w-6 text-blue-600 mr-3" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Download Resource</h2>
              {resource.is_premium && (
                <div className="flex items-center mt-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                  <span className="text-sm text-yellow-600 font-medium">Premium Resource</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Resource Info */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
            <p className="text-gray-600 mb-4">{resource.description}</p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700">Subject:</span>
                <span className="ml-2 text-gray-600">{resource.subject}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Grade:</span>
                <span className="ml-2 text-gray-600">{resource.grade}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Year:</span>
                <span className="ml-2 text-gray-600">{resource.year}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Term:</span>
                <span className="ml-2 text-gray-600">Term {resource.term}</span>
              </div>
            </div>
          </div>

          {/* Premium Warning */}
          {resource.is_premium && !canDownload && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-yellow-800 mb-1">Premium Resource</h4>
                  <p className="text-sm text-yellow-700 mb-3">
                    This is a premium resource. Upgrade to access unlimited downloads and premium content.
                  </p>
                  <button
                    onClick={onSubscribe}
                    className="bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-700 transition-colors"
                  >
                    Upgrade to Premium
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* File Selection */}
          {canDownload && (
            <>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-medium text-gray-900">Select Files to Download</h4>
                  <button
                    onClick={handleSelectAll}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    {selectedFiles.length === resource.files.length ? 'Deselect All' : 'Select All'}
                  </button>
                </div>
                
                <div className="space-y-2">
                  {resource.files.map((file, index) => (
                    <div
                      key={index}
                      className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                        selectedFiles.includes(index) || selectedFiles.length === 0
                          ? 'border-blue-300 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleFileToggle(index)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedFiles.includes(index) || selectedFiles.length === 0}
                            onChange={() => handleFileToggle(index)}
                            className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <div>
                            <div className="font-medium text-gray-900">{file.name}</div>
                            <div className="text-sm text-gray-500">
                              {getFileTypeLabel(file.type)} • {formatFileSize(file.size)}
                            </div>
                          </div>
                        </div>
                        <FileText className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Download Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    {selectedFiles.length === 0 ? resource.files.length : selectedFiles.length} file(s) selected
                  </span>
                  <span className="font-medium text-gray-900">
                    Total size: {formatFileSize(totalSize)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          {canDownload && (
            <button
              onClick={handleDownload}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </button>
          )}
        </div>
      </div>
    </div>
  );
}