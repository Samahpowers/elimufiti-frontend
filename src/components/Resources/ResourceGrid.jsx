import React from 'react';
import { Download, Calendar, BookOpen, FileText, User, Star } from 'lucide-react';
import { GRADE_LEVELS } from '../../types';

export default function ResourceGrid({ resources, onDownload }) {
  const getResourceTypeIcon = (type) => {
    switch (type) {
      case 'lesson_plan':
        return BookOpen;
      case 'assessment':
        return FileText;
      case 'worksheet':
        return FileText;
      case 'teaching_aid':
        return BookOpen;
      default:
        return FileText;
    }
  };

  const getResourceTypeLabel = (type) => {
    switch (type) {
      case 'lesson_plan':
        return 'Lesson Plan';
      case 'assessment':
        return 'Assessment';
      case 'worksheet':
        return 'Worksheet';
      case 'teaching_aid':
        return 'Teaching Aid';
      default:
        return 'Resource';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (resources.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
        <p className="text-gray-500">Try adjusting your filters to find more resources.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {resources.map((resource) => {
        const IconComponent = getResourceTypeIcon(resource.resource_type);
        const totalSize = resource.files.reduce((sum, file) => sum + file.size, 0);
        
        return (
          <div key={resource.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <IconComponent className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-blue-600">
                      {getResourceTypeLabel(resource.resource_type)}
                    </span>
                    {resource.is_premium && (
                      <Star className="h-4 w-4 text-yellow-500 fill-current inline ml-2" />
                    )}
                  </div>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {GRADE_LEVELS[resource.grade]}
                </span>
              </div>

              {/* Title and Description */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {resource.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {resource.description}
              </p>

              {/* Metadata */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-500">
                  <BookOpen className="h-4 w-4 mr-2" />
                  <span>{resource.subject}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{resource.year} - Term {resource.term}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <User className="h-4 w-4 mr-2" />
                  <span>{resource.download_count} downloads</span>
                </div>
              </div>

              {/* Files */}
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">
                  {resource.files.length} file{resource.files.length !== 1 ? 's' : ''} • {formatFileSize(totalSize)}
                </div>
                <div className="space-y-1">
                  {resource.files.slice(0, 2).map((file, index) => (
                    <div key={index} className="text-xs text-gray-500 truncate">
                      📄 {file.name}
                    </div>
                  ))}
                  {resource.files.length > 2 && (
                    <div className="text-xs text-gray-500">
                      +{resource.files.length - 2} more file{resource.files.length - 2 !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              </div>

              {/* Download Button */}
              <button
                onClick={() => onDownload(resource)}
                className={`w-full flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors ${
                  resource.is_premium
                    ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <Download className="h-4 w-4 mr-2" />
                {resource.is_premium ? 'Premium Download' : 'Download'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}