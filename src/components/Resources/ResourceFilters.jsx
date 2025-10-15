import React from 'react';
import { Search, Filter } from 'lucide-react';
import { SUBJECTS, GRADE_LEVELS } from '../../types';

export default function ResourceFilters({
  searchTerm,
  onSearchChange,
  selectedGrade,
  onGradeChange,
  selectedSubject,
  onSubjectChange,
  selectedYear,
  onYearChange,
  selectedTerm,
  onTermChange,
  selectedType,
  onTypeChange
}) {
  const resourceTypes = [
    { value: '', label: 'All Types' },
    { value: 'lesson_plan', label: 'Lesson Plans' },
    { value: 'assessment', label: 'Assessments' },
    { value: 'worksheet', label: 'Worksheets' },
    { value: 'teaching_aid', label: 'Teaching Aids' }
  ];

  const years = [
    { value: '', label: 'All Years' },
    { value: '2025', label: '2025' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' }
  ];

  const terms = [
    { value: '', label: 'All Terms' },
    { value: '1', label: 'Term 1' },
    { value: '2', label: 'Term 2' },
    { value: '3', label: 'Term 3' }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
      <div className="flex items-center mb-4">
        <Filter className="h-5 w-5 text-gray-500 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">Filter Resources</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Grade Level */}
        <select
          value={selectedGrade}
          onChange={(e) => onGradeChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">All Grades</option>
          {Object.entries(GRADE_LEVELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>

        {/* Subject */}
        <select
          value={selectedSubject}
          onChange={(e) => onSubjectChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">All Subjects</option>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>{subject}</option>
          ))}
        </select>

        {/* Year */}
        <select
          value={selectedYear}
          onChange={(e) => onYearChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {years.map((year) => (
            <option key={year.value} value={year.value}>{year.label}</option>
          ))}
        </select>

        {/* Term */}
        <select
          value={selectedTerm}
          onChange={(e) => onTermChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {terms.map((term) => (
            <option key={term.value} value={term.value}>{term.label}</option>
          ))}
        </select>

        {/* Resource Type */}
        <select
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {resourceTypes.map((type) => (
            <option key={type.value} value={type.value}>{type.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}