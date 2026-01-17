import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Assignment = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [filter, setFilter] = useState('all');
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      assignmentTitle: 'Algebra Basics',
      assignmentName: 'Quadratic Equations Practice',
      subject: 'Mathematics',
      class: '10',
      section: 'A',
      date: '2025-01-15',
      dueDate: '2025-01-22',
      files: ['algebra_worksheet.pdf'],
      totalMarks: 100,
      grade: 'A',
      status: 'Published'
    },
    {
      id: 2,
      assignmentTitle: 'Chemical Reactions',
      assignmentName: 'Balancing Equations',
      subject: 'Science',
      class: '10',
      section: 'B',
      date: '2025-01-18',
      dueDate: '2025-01-25',
      files: ['chemistry_lab.pdf', 'reaction_notes.docx'],
      totalMarks: 50,
      grade: 'B+',
      status: 'Published'
    },
    {
      id: 3,
      assignmentTitle: 'Shakespeare Sonnets',
      assignmentName: 'Poetry Analysis',
      subject: 'English',
      class: '11',
      section: 'A',
      date: '2025-01-20',
      dueDate: '2025-01-30',
      files: ['sonnets_analysis.pdf'],
      totalMarks: 80,
      grade: 'A-',
      status: 'Published'
    },
    {
      id: 4,
      assignmentTitle: 'Indian Independence',
      assignmentName: 'Freedom Movement Research',
      subject: 'History',
      class: '12',
      section: 'A',
      date: '2025-01-22',
      dueDate: '2025-02-05',
      files: ['independence_timeline.pdf'],
      totalMarks: 75,
      grade: '',
      status: 'Draft'
    },
    {
      id: 5,
      assignmentTitle: 'Trigonometry',
      assignmentName: 'Advanced Problems',
      subject: 'Mathematics',
      class: '11',
      section: 'C',
      date: '2025-01-25',
      dueDate: '2025-02-02',
      files: ['trigonometry_problems.pdf'],
      totalMarks: 60,
      grade: '',
      status: 'Published'
    }
  ]);
  const [formData, setFormData] = useState({
    assignmentTitle: '',
    assignmentName: '',
    subject: '',
    class: '',
    section: '',
    files: [],
    date: '',
    dueDate: '',
    assignedStudents: [],
    gradingType: '',
    totalMarks: '',
    grade: ''
  });

  const students = [
    { id: 1, name: 'John Doe', class: '10A', section: 'A' },
    { id: 2, name: 'Jane Smith', class: '10A', section: 'A' },
    { id: 3, name: 'Mike Johnson', class: '10B', section: 'B' },
    { id: 4, name: 'Sarah Wilson', class: '10A', section: 'A' },
    { id: 5, name: 'David Brown', class: '10B', section: 'B' }
  ];

  const subjects = {
    '10': ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi', 'Computer Science'],
    '11': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Computer Science', 'Economics', 'Business Studies'],
    '12': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Computer Science', 'Economics', 'Business Studies', 'Accountancy']
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (files) => {
    setFormData(prev => ({
      ...prev,
      files: [...prev.files, ...Array.from(files)]
    }));
  };

  const handleStudentSelect = (studentId) => {
    setFormData(prev => ({
      ...prev,
      assignedStudents: prev.assignedStudents.includes(studentId)
        ? prev.assignedStudents.filter(id => id !== studentId)
        : [...prev.assignedStudents, studentId]
    }));
  };

  const handleSelectAll = () => {
    const allStudentIds = students.map(student => student.id);
    setFormData(prev => ({
      ...prev,
      assignedStudents: allStudentIds
    }));
  };

  const handleDeselectAll = () => {
    setFormData(prev => ({
      ...prev,
      assignedStudents: []
    }));
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (type) => {
    const newAssignment = {
      id: assignments.length + 1,
      assignmentTitle: formData.assignmentTitle,
      assignmentName: formData.assignmentName,
      subject: formData.subject,
      class: formData.class,
      section: formData.section || 'A',
      date: formData.date,
      dueDate: formData.dueDate,
      files: formData.files.map(file => file.name),
      totalMarks: formData.totalMarks,
      grade: formData.grade,
      status: type === 'publish' ? 'Published' : 'Draft'
    };

    setAssignments(prev => [newAssignment, ...prev]);

    if (type === 'publish') {
      alert('Assignment published successfully!');
    } else {
      alert('Assignment saved as draft!');
    }
    
    setIsModalOpen(false);
    setCurrentStep(1);
    setFormData({
      assignmentTitle: '',
      assignmentName: '',
      subject: '',
      class: '',
      section: '',
      files: [],
      date: '',
      dueDate: '',
      assignedStudents: [],
      gradingType: '',
      totalMarks: '',
      grade: ''
    });
  };

  const handleDownload = (fileName) => {
    alert(`Downloading ${fileName}`);
    // In real implementation, this would trigger actual file download
    const link = document.createElement('a');
    link.href = `#${fileName}`;
    link.download = fileName;
    link.click();
  };

  const getStatusBadge = (status) => {
    return status === 'Published' ? 'assi-status-published' : 'assi-status-draft';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const openAssignmentDetail = (assignment) => {
    setSelectedAssignment(assignment);
    setIsDetailModalOpen(true);
  };

  const deleteAssignment = (assignmentId) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      setAssignments(prev => prev.filter(assignment => assignment.id !== assignmentId));
      setIsDetailModalOpen(false);
    }
  };

  const filteredAssignments = assignments.filter(assignment => {
    if (filter === 'all') return true;
    return assignment.status.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="assi-container">
      <motion.div
        className="assi-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="assi-heading">Assignments</h1>
        <div className="assi-button-group">
          <motion.button
            className="assi-btn assi-btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
          >
            Create New Assignment
          </motion.button>
          <motion.button
            className="assi-btn assi-btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Set Reminder
          </motion.button>
        </div>
      </motion.div>

      {/* History and Filter Section */}
      <motion.div
        className="assi-history-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="assi-history-header">
          <h2 className="assi-history-heading">Assignment History - 2025</h2>
          <div className="assi-filters">
            <button 
              className={`assi-filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`assi-filter-btn ${filter === 'published' ? 'active' : ''}`}
              onClick={() => setFilter('published')}
            >
              Published
            </button>
            <button 
              className={`assi-filter-btn ${filter === 'draft' ? 'active' : ''}`}
              onClick={() => setFilter('draft')}
            >
              Drafts
            </button>
          </div>
        </div>

        <div className="assi-stats">
          <div className="assi-stat-card">
            <span className="assi-stat-number">{assignments.length}</span>
            <span className="assi-stat-label">Total</span>
          </div>
          <div className="assi-stat-card">
            <span className="assi-stat-number">{assignments.filter(a => a.status === 'Published').length}</span>
            <span className="assi-stat-label">Published</span>
          </div>
          <div className="assi-stat-card">
            <span className="assi-stat-number">{assignments.filter(a => a.status === 'Draft').length}</span>
            <span className="assi-stat-label">Drafts</span>
          </div>
        </div>

        {/* Assignments Grid */}
        <div className="assi-assignments-grid">
          {filteredAssignments.map((assignment) => (
            <motion.div
              key={assignment.id}
              className="assi-assignment-card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="assi-card-content">
                <div className="assi-card-main">
                  <h3 className="assi-card-title">{assignment.assignmentTitle}</h3>
                  <p className="assi-card-subtitle">{assignment.assignmentName}</p>
                  <div className="assi-card-details">
                    <span className="assi-card-subject">{assignment.subject}</span>
                    <span className="assi-card-class">Class {assignment.class} - Section {assignment.section}</span>
                  </div>
                  <div className="assi-card-date">
                    {formatDate(assignment.date)}
                  </div>
                </div>
                <div className="assi-card-actions">
                  <motion.button
                    className="assi-view-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => openAssignmentDetail(assignment)}
                  >
                    👁️ View
                  </motion.button>
                  <span className={`assi-status-badge ${getStatusBadge(assignment.status)}`}>
                    {assignment.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredAssignments.length === 0 && (
          <div className="assi-empty-state">
            <div className="assi-empty-icon">📚</div>
            <h3>No Assignments Found</h3>
            <p>Create your first assignment to get started</p>
            <motion.button
              className="assi-btn assi-btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
            >
              Create Assignment
            </motion.button>
          </div>
        )}
      </motion.div>

      {/* Create Assignment Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="assi-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className="assi-modal"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="assi-modal-header">
                <motion.button
                  className="assi-back-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => currentStep === 1 ? setIsModalOpen(false) : prevStep()}
                >
                  ←
                </motion.button>
                <h2 className="assi-modal-heading">
                  {currentStep === 1 ? 'Create Assignment' : 'Assignment Details'}
                </h2>
                <div style={{ width: '40px' }}></div>
              </div>

              <div className="assi-modal-content">
                {currentStep === 1 && (
                  <motion.div
                    className="assi-step-1"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                  >
                    <div className="assi-input-group">
                      <label className="assi-label">Assignment Title</label>
                      <input
                        type="text"
                        name="assignmentTitle"
                        value={formData.assignmentTitle}
                        onChange={handleInputChange}
                        className="assi-input"
                        placeholder="Enter assignment title"
                      />
                    </div>

                    <div className="assi-input-group">
                      <label className="assi-label">Assignment Name</label>
                      <input
                        type="text"
                        name="assignmentName"
                        value={formData.assignmentName}
                        onChange={handleInputChange}
                        className="assi-input"
                        placeholder="Enter assignment name"
                      />
                    </div>

                    <div className="assi-input-row">
                      <div className="assi-input-group">
                        <label className="assi-label">Class</label>
                        <select
                          name="class"
                          value={formData.class}
                          onChange={handleInputChange}
                          className="assi-input"
                        >
                          <option value="">Select Class</option>
                          <option value="10">Grade 10</option>
                          <option value="11">Grade 11</option>
                          <option value="12">Grade 12</option>
                        </select>
                      </div>

                      <div className="assi-input-group">
                        <label className="assi-label">Section</label>
                        <select
                          name="section"
                          value={formData.section}
                          onChange={handleInputChange}
                          className="assi-input"
                        >
                          <option value="">Select Section</option>
                          <option value="A">Section A</option>
                          <option value="B">Section B</option>
                          <option value="C">Section C</option>
                        </select>
                      </div>
                    </div>

                    <div className="assi-input-group">
                      <label className="assi-label">Subject</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="assi-input"
                        disabled={!formData.class}
                      >
                        <option value="">Select Subject</option>
                        {formData.class && subjects[formData.class]?.map(subject => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                      {!formData.class && (
                        <p className="assi-hint">Please select class first</p>
                      )}
                    </div>

                    <div className="assi-upload-section">
                      <h3 className="assi-upload-heading">Upload File</h3>
                      <div className="assi-upload-area">
                        <div className="assi-upload-content">
                          <p>Drag and drop files here or</p>
                          <label htmlFor="file-upload" className="assi-browse-btn">
                            Browse File System
                          </label>
                          <input
                            id="file-upload"
                            type="file"
                            multiple
                            onChange={(e) => handleFileUpload(e.target.files)}
                            className="assi-file-input"
                          />
                        </div>
                      </div>
                      {formData.files.length > 0 && (
                        <div className="assi-uploaded-files">
                          <h4>Uploaded Files:</h4>
                          {formData.files.map((file, index) => (
                            <div key={index} className="assi-file-item">
                              📄 {file.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <motion.button
                      className="assi-next-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={nextStep}
                      disabled={!formData.assignmentTitle || !formData.assignmentName || !formData.subject}
                    >
                      Next
                    </motion.button>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    className="assi-step-2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                  >
                    <h3 className="assi-section-heading">Assignment Schedule</h3>
                    
                    <div className="assi-input-row">
                      <div className="assi-input-group">
                        <label className="assi-label">Date</label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="assi-input"
                        />
                      </div>

                      <div className="assi-input-group">
                        <label className="assi-label">Due Date</label>
                        <input
                          type="date"
                          name="dueDate"
                          value={formData.dueDate}
                          onChange={handleInputChange}
                          className="assi-input"
                        />
                      </div>
                    </div>

                    <h3 className="assi-section-heading">Assigned Students</h3>
                    
                    <div className="assi-student-controls">
                      <button
                        type="button"
                        className="assi-select-all-btn"
                        onClick={handleSelectAll}
                      >
                        Select All
                      </button>
                      <button
                        type="button"
                        className="assi-deselect-all-btn"
                        onClick={handleDeselectAll}
                      >
                        Deselect All
                      </button>
                    </div>

                    <div className="assi-student-list">
                      {students.map(student => (
                        <div key={student.id} className="assi-student-item">
                          <label className="assi-checkbox-label">
                            <input
                              type="checkbox"
                              checked={formData.assignedStudents.includes(student.id)}
                              onChange={() => handleStudentSelect(student.id)}
                              className="assi-checkbox"
                            />
                            <span className="assi-checkbox-custom"></span>
                            {student.name} - {student.class} ({student.section})
                          </label>
                        </div>
                      ))}
                    </div>

                    <h3 className="assi-section-heading">Grading Options</h3>
                    
                    <div className="assi-input-row">
                      <div className="assi-input-group">
                        <label className="assi-label">Total Marks</label>
                        <input
                          type="number"
                          name="totalMarks"
                          value={formData.totalMarks}
                          onChange={handleInputChange}
                          className="assi-input"
                          placeholder="Enter total marks"
                        />
                      </div>

                      <div className="assi-input-group">
                        <label className="assi-label">Grade</label>
                        <input
                          type="text"
                          name="grade"
                          value={formData.grade}
                          onChange={handleInputChange}
                          className="assi-input"
                          placeholder="Enter grade (A, B, C, etc.)"
                        />
                      </div>
                    </div>

                    <div className="assi-action-buttons">
                      <motion.button
                        className="assi-draft-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSubmit('draft')}
                      >
                        Save as Draft
                      </motion.button>
                      <motion.button
                        className="assi-publish-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSubmit('publish')}
                      >
                        Publish Assignment
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Assignment Detail Modal */}
      <AnimatePresence>
        {isDetailModalOpen && selectedAssignment && (
          <motion.div
            className="assi-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDetailModalOpen(false)}
          >
            <motion.div
              className="assi-detail-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="assi-detail-modal-header">
                <h2 className="assi-detail-modal-heading">{selectedAssignment.assignmentTitle}</h2>
                <motion.button
                  className="assi-close-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsDetailModalOpen(false)}
                >
                  ✕
                </motion.button>
              </div>

              <div className="assi-detail-modal-content">
                <div className="assi-detail-section">
                  <h3 className="assi-detail-section-heading">Assignment Details</h3>
                  <div className="assi-detail-grid">
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Assignment Name:</span>
                      <span className="assi-detail-value">{selectedAssignment.assignmentName}</span>
                    </div>
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Subject:</span>
                      <span className="assi-detail-value">{selectedAssignment.subject}</span>
                    </div>
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Class & Section:</span>
                      <span className="assi-detail-value">Class {selectedAssignment.class} - Section {selectedAssignment.section}</span>
                    </div>
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Date:</span>
                      <span className="assi-detail-value">{formatDate(selectedAssignment.date)}</span>
                    </div>
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Due Date:</span>
                      <span className="assi-detail-value assi-due-date">{formatDate(selectedAssignment.dueDate)}</span>
                    </div>
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Total Marks:</span>
                      <span className="assi-detail-value assi-marks">{selectedAssignment.totalMarks}</span>
                    </div>
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Grade:</span>
                      <span className="assi-detail-value">{selectedAssignment.grade || 'Not graded'}</span>
                    </div>
                    <div className="assi-detail-item">
                      <span className="assi-detail-label">Status:</span>
                      <span className={`assi-detail-value ${getStatusBadge(selectedAssignment.status)}`}>
                        {selectedAssignment.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="assi-detail-section">
                  <h3 className="assi-detail-section-heading">Attached Files</h3>
                  <div className="assi-detail-files">
                    {selectedAssignment.files.map((file, index) => (
                      <motion.button
                        key={index}
                        className="assi-detail-file-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDownload(file)}
                      >
                        📄 {file}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="assi-detail-actions">
                  <motion.button
                    className="assi-delete-detail-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteAssignment(selectedAssignment.id)}
                  >
                    🗑️ Delete Assignment
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .assi-container {
          font-family: 'Roboto', sans-serif;
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .assi-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .assi-heading {
          color: #4a6a27;
          font-size: 2.5rem;
          font-weight: 700;
          margin: 0;
        }

        .assi-button-group {
          display: flex;
          gap: 15px;
        }

        .assi-btn {
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Roboto', sans-serif;
        }

        .assi-btn-primary {
          background: #8CC63F;          color: white;
        }

        .assi-btn-secondary {
          background: transparent;
          color: #4a6a27;
          border: 2px solid #4a6a27;
        }

        /* History Section Styles */
        .assi-history-section {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .assi-history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
          flex-wrap: wrap;
          gap: 15px;
        }

        .assi-history-heading {
          color: #4a6a27;
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
        }

        .assi-filters {
          display: flex;
          gap: 10px;
        }

        .assi-filter-btn {
          padding: 8px 16px;
          border: 2px solid #4a6a27;
          background: white;
          color: #4a6a27;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .assi-filter-btn.active,
        .assi-filter-btn:hover {
          background: #8CC63F;          color: white;
        }

        .assi-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
          margin-bottom: 30px;
        }

        .assi-stat-card {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
          border: 1px solid #e0e0e0;
        }

        .assi-stat-number {
          display: block;
          font-size: 2rem;
          font-weight: 700;
          color: #4a6a27;
          margin-bottom: 5px;
        }

        .assi-stat-label {
          color: #666;
          font-size: 0.9rem;
          font-weight: 600;
        }

        /* Assignments Grid */
        .assi-assignments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 20px;
        }

        .assi-assignment-card {
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          padding: 20px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .assi-assignment-card:hover {
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }

        .assi-card-content {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .assi-card-main {
          flex: 1;
        }

        .assi-card-title {
          color: #333;
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0 0 8px 0;
        }

        .assi-card-subtitle {
          color: #666;
          font-size: 0.9rem;
          margin: 0 0 15px 0;
        }

        .assi-card-details {
          display: flex;
          flex-direction: column;
          gap: 5px;
          margin-bottom: 15px;
        }

        .assi-card-subject {
          background: rgba(74, 106, 39, 0.1);
          color: #4a6a27;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          align-self: flex-start;
        }

        .assi-card-class {
          color: #666;
          font-size: 0.8rem;
        }

        .assi-card-date {
          color: #999;
          font-size: 0.8rem;
          font-style: italic;
        }

        .assi-card-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 15px;
        }

        .assi-view-btn {
          background: #8CC63F;          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .assi-view-btn:hover {
          background: #3a5520;
        }

        .assi-status-badge {
          padding: 6px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .assi-status-published {
          background: #d4edda;
          color: #155724;
        }

        .assi-status-draft {
          background: #fff3cd;
          color: #856404;
        }

        .assi-empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #666;
        }

        .assi-empty-icon {
          font-size: 4rem;
          margin-bottom: 20px;
        }

        .assi-empty-state h3 {
          color: #4a6a27;
          margin-bottom: 10px;
        }

        /* Detail Modal Styles */
        .assi-detail-modal {
          background: white;
          border-radius: 12px;
          width: 90%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }

        .assi-detail-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          border-bottom: 1px solid #e0e0e0;
          background: #f8f9fa;
          border-radius: 12px 12px 0 0;
        }

        .assi-detail-modal-heading {
          color: #4a6a27;
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
        }

        .assi-close-btn {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #666;
          padding: 5px;
          border-radius: 5px;
          transition: background 0.3s ease;
        }

        .assi-close-btn:hover {
          background: rgba(0, 0, 0, 0.1);
        }

        .assi-detail-modal-content {
          padding: 20px;
        }

        .assi-detail-section {
          margin-bottom: 25px;
        }

        .assi-detail-section-heading {
          color: #4a6a27;
          font-size: 1.2rem;
          margin-bottom: 15px;
          border-bottom: 2px solid #4a6a27;
          padding-bottom: 8px;
        }

        .assi-detail-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .assi-detail-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f0f0f0;
        }

        .assi-detail-label {
          font-weight: 600;
          color: #333;
        }

        .assi-detail-value {
          color: #666;
          text-align: right;
        }

        .assi-due-date {
          color: #d35400;
          font-weight: 600;
        }

        .assi-marks {
          background: #3498db;
          color: white;
          padding: 4px 8px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.8rem;
        }

        .assi-detail-files {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .assi-detail-file-btn {
          background: transparent;
          border: 1px solid #4a6a27;
          color: #4a6a27;
          padding: 10px;
          border-radius: 6px;
          cursor: pointer;
          text-align: left;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .assi-detail-file-btn:hover {
          background: #8CC63F;          color: white;
        }

        .assi-detail-actions {
          display: flex;
          justify-content: center;
          margin-top: 25px;
        }

        .assi-delete-detail-btn {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .assi-delete-detail-btn:hover {
          background: #c0392b;
        }

        /* Modal Styles (Create Assignment) */
        .assi-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1000;
          display: flex;
          justify-content: flex-end;
          align-items: flex-start;
          padding: 20px;
        }

        .assi-modal {
          width: 90%;
          max-width: 600px;
          height: 100%;
          max-height: 90vh;
          background: white;
          overflow-y: auto;
          position: relative;
          border-radius: 12px;
        }

        .assi-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          border-bottom: 1px solid #e0e0e0;
          background: #f8f9fa;
          border-radius: 12px 12px 0 0;
        }

        .assi-back-btn {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #4a6a27;
          padding: 5px 10px;
          border-radius: 5px;
          transition: background 0.3s ease;
        }

        .assi-back-btn:hover {
          background: rgba(74, 106, 39, 0.1);
        }

        .assi-modal-heading {
          color: #4a6a27;
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
        }

        .assi-modal-content {
          padding: 20px;
        }

        .assi-input-group {
          margin-bottom: 20px;
        }

        .assi-input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .assi-label {
          display: block;
          margin-bottom: 8px;
          color: #4a6a27;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .assi-input {
          width: 100%;
          padding: 12px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
          font-family: 'Roboto', sans-serif;
        }

        .assi-input:focus {
          outline: none;
          border-color: #4a6a27;
        }

        .assi-input:disabled {
          background: #f5f5f5;
          cursor: not-allowed;
        }

        .assi-upload-section {
          margin: 30px 0;
        }

        .assi-upload-heading {
          color: #4a6a27;
          margin-bottom: 15px;
          font-size: 1.2rem;
        }

        .assi-upload-area {
          border: 2px dashed #4a6a27;
          border-radius: 12px;
          padding: 40px 20px;
          text-align: center;
          background: rgba(74, 106, 39, 0.05);
          transition: all 0.3s ease;
        }

        .assi-upload-area:hover {
          background: rgba(74, 106, 39, 0.1);
        }

        .assi-upload-content p {
          margin-bottom: 15px;
          color: #666;
        }

        .assi-browse-btn {
          background: #8CC63F;          color: white;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .assi-browse-btn:hover {
          background: #3a5520;
        }

        .assi-file-input {
          display: none;
        }

        .assi-next-btn {
          width: 100%;
          background: #8CC63F;          color: white;
          padding: 15px;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          margin-top: 20px;
          transition: background 0.3s ease;
        }

        .assi-next-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .assi-section-heading {
          color: #4a6a27;
          margin: 25px 0 15px 0;
          font-size: 1.2rem;
          border-bottom: 2px solid #4a6a27;
          padding-bottom: 8px;
        }

        .assi-student-controls {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
        }

        .assi-select-all-btn,
        .assi-deselect-all-btn {
          padding: 8px 16px;
          border: 1px solid #4a6a27;
          background: white;
          color: #4a6a27;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .assi-select-all-btn:hover,
        .assi-deselect-all-btn:hover {
          background: #8CC63F;          color: white;
        }

        .assi-student-list {
          max-height: 200px;
          overflow-y: auto;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 10px;
        }

        .assi-student-item {
          padding: 10px;
          border-bottom: 1px solid #f0f0f0;
        }

        .assi-student-item:last-child {
          border-bottom: none;
        }

        .assi-checkbox-label {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-size: 0.9rem;
        }

        .assi-checkbox {
          display: none;
        }

        .assi-checkbox-custom {
          width: 20px;
          height: 20px;
          border: 2px solid #4a6a27;
          border-radius: 4px;
          margin-right: 10px;
          position: relative;
          transition: all 0.3s ease;
        }

        .assi-checkbox:checked + .assi-checkbox-custom {
          background: #8CC63F;        }

        .assi-checkbox:checked + .assi-checkbox-custom::after {
          content: '✓';
          position: absolute;
          color: white;
          font-size: 14px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .assi-action-buttons {
          display: flex;
          gap: 15px;
          margin-top: 30px;
        }

        .assi-draft-btn,
        .assi-publish-btn {
          flex: 1;
          padding: 15px;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .assi-draft-btn {
          background: transparent;
          color: #4a6a27;
          border: 2px solid #4a6a27;
        }

        .assi-draft-btn:hover {
          background: rgba(74, 106, 39, 0.1);
        }

        .assi-publish-btn {
          background: #8CC63F;          color: white;
        }

        .assi-publish-btn:hover {
          background: #3a5520;
        }

        .assi-hint {
          color: #666;
          font-size: 0.8rem;
          margin-top: 5px;
          font-style: italic;
        }

        .assi-uploaded-files {
          margin-top: 15px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .assi-uploaded-files h4 {
          margin: 0 0 10px 0;
          color: #4a6a27;
          font-size: 0.9rem;
        }

        .assi-file-item {
          padding: 5px 0;
          font-size: 0.8rem;
          color: #333;
        }

        @media (max-width: 768px) {
          .assi-header {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }

          .assi-heading {
            font-size: 2rem;
          }

          .assi-button-group {
            flex-direction: column;
            width: 100%;
          }

          .assi-btn {
            width: 100%;
          }

          .assi-history-header {
            flex-direction: column;
            text-align: center;
          }

          .assi-filters {
            justify-content: center;
          }

          .assi-assignments-grid {
            grid-template-columns: 1fr;
          }

          .assi-stats {
            grid-template-columns: repeat(3, 1fr);
          }

          .assi-modal-overlay {
            padding: 10px;
          }

          .assi-modal {
            width: 100%;
            height: 100%;
            max-height: 100vh;
            border-radius: 0;
          }

          .assi-detail-modal {
            width: 95%;
          }

          .assi-input-row {
            grid-template-columns: 1fr;
          }

          .assi-action-buttons {
            flex-direction: column;
          }

          .assi-detail-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
          }

          .assi-detail-value {
            text-align: left;
          }
        }

        @media (max-width: 480px) {
          .assi-container {
            padding: 10px;
          }

          .assi-stats {
            grid-template-columns: 1fr;
          }

          .assi-stat-card {
            padding: 15px;
          }

          .assi-stat-number {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Assignment;