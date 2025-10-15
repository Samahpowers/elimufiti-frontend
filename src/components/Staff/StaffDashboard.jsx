import React, { useState } from 'react';
import { Upload, FileText, Users, BarChart3, Plus } from 'lucide-react';
import UploadResourceForm from './UploadResourceForm';

export default function StaffDashboard() {
  const [showUploadForm, setShowUploadForm] = useState(false);

  const handleUpload = (resourceData) => {
    console.log('Uploading resource:', resourceData);
    // TODO: Implement actual upload logic
  };

  const stats = [
    {
      name: 'Resources Uploaded',
      value: '24',
      icon: FileText,
      color: 'bg-blue-500'
    },
    {
      name: 'Total Downloads',
      value: '1,234',
      icon: BarChart3,
      color: 'bg-green-500'
    },
    {
      name: 'Active Users',
      value: '89',
      icon: Users,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Staff Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage and upload educational resources</p>
        </div>
        <button
          onClick={() => setShowUploadForm(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Upload Resource
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg mr-4`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Uploads */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Uploads</h2>
        </div>
        <div className="p-6">
          <div className="text-center py-8">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No resources uploaded yet</h3>
            <p className="text-gray-500 mb-4">Start by uploading your first educational resource</p>
            <button
              onClick={() => setShowUploadForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Upload Resource
            </button>
          </div>
        </div>
      </div>

      {/* Upload Form Modal */}
      {showUploadForm && (
        <UploadResourceForm
          onClose={() => setShowUploadForm(false)}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
}