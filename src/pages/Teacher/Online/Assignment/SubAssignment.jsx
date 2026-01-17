import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Bell, 
  BarChart3, 
  FileText, 
  CheckCircle, 
  Clock, 
  Eye, 
  Edit3, 
  Trash2, 
  X, 
  User, 
  BookOpen, 
  Calendar,
  Download,
  Save,
  Award,
  Users,
  BookMarked
} from 'lucide-react';

const SubAssignment = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editAssignment, setEditAssignment] = useState(null);
  const [gradeInput, setGradeInput] = useState('');
  const [marksInput, setMarksInput] = useState('');
  const [feedbackInput, setFeedbackInput] = useState('');

  // Student assignments data
  const [studentAssignments, setStudentAssignments] = useState([
    {
      id: 1,
      studentId: 1,
      studentName: 'Rahul Sharma',
      assignmentId: 1,
      assignmentTitle: 'Algebra Basics',
      subject: 'Mathematics',
      class: '10',
      section: 'A',
      assignedDate: '2025-01-15',
      dueDate: '2025-01-22',
      submittedDate: '2025-01-20',
      status: 'submitted',
      grade: 'A',
      totalMarks: 100,
      obtainedMarks: 92,
      files: ['algebra_solution.pdf'],
      teacherFeedback: 'Excellent work! Showed great understanding of quadratic equations.'
    },
    {
      id: 2,
      studentId: 2,
      studentName: 'Priya Patel',
      assignmentId: 1,
      assignmentTitle: 'Algebra Basics',
      subject: 'Mathematics',
      class: '10',
      section: 'A',
      assignedDate: '2025-01-15',
      dueDate: '2025-01-22',
      submittedDate: '2025-01-21',
      status: 'submitted',
      grade: 'B+',
      totalMarks: 100,
      obtainedMarks: 85,
      files: ['algebra_work.pdf'],
      teacherFeedback: 'Good effort, but need to work on formula application.'
    },
    {
      id: 3,
      studentId: 3,
      studentName: 'Amit Kumar',
      assignmentId: 2,
      assignmentTitle: 'Chemical Reactions',
      subject: 'Science',
      class: '10',
      section: 'B',
      assignedDate: '2025-01-18',
      dueDate: '2025-01-25',
      submittedDate: '',
      status: 'not-submitted',
      grade: '',
      totalMarks: 50,
      obtainedMarks: '',
      files: [],
      teacherFeedback: ''
    },
    {
      id: 4,
      studentId: 4,
      studentName: 'Sneha Gupta',
      assignmentId: 1,
      assignmentTitle: 'Algebra Basics',
      subject: 'Mathematics',
      class: '10',
      section: 'A',
      assignedDate: '2025-01-15',
      dueDate: '2025-01-22',
      submittedDate: '',
      status: 'not-submitted',
      grade: '',
      totalMarks: 100,
      obtainedMarks: '',
      files: [],
      teacherFeedback: ''
    },
    {
      id: 5,
      studentId: 5,
      studentName: 'Vikram Singh',
      assignmentId: 2,
      assignmentTitle: 'Chemical Reactions',
      subject: 'Science',
      class: '10',
      section: 'B',
      assignedDate: '2025-01-18',
      dueDate: '2025-01-25',
      submittedDate: '2025-01-24',
      status: 'submitted',
      grade: 'A-',
      totalMarks: 50,
      obtainedMarks: 45,
      files: ['chem_project.pdf'],
      teacherFeedback: 'Well done! Good lab report writing skills.'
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

  // Filter assignments based on active tab
  const filteredAssignments = studentAssignments.filter(assignment => {
    if (activeTab === 'all') return true;
    if (activeTab === 'submitted') return assignment.status === 'submitted';
    if (activeTab === 'not-submitted') return assignment.status === 'not-submitted';
    return true;
  });

  const handleViewStudent = (assignment) => {
    setSelectedStudent(assignment);
    setGradeInput(assignment.grade || '');
    setMarksInput(assignment.obtainedMarks || '');
    setFeedbackInput(assignment.teacherFeedback || '');
  };

  const handleCloseView = () => {
    setSelectedStudent(null);
    setGradeInput('');
    setMarksInput('');
    setFeedbackInput('');
  };

  const handleOpenEdit = (assignment) => {
    setEditAssignment(assignment);
    setGradeInput(assignment.grade || '');
    setMarksInput(assignment.obtainedMarks || '');
    setFeedbackInput(assignment.teacherFeedback || '');
  };

  const handleCloseEdit = () => {
    setEditAssignment(null);
    setGradeInput('');
    setMarksInput('');
    setFeedbackInput('');
  };

  const handleGradeSubmit = () => {
    if (!gradeInput) {
      alert('Please enter a grade');
      return;
    }

    setStudentAssignments(prev => 
      prev.map(assignment => 
        assignment.id === selectedStudent.id 
          ? { 
              ...assignment, 
              grade: gradeInput,
              obtainedMarks: marksInput,
              teacherFeedback: feedbackInput,
              status: 'submitted'
            }
          : assignment
      )
    );

    alert(`Grade ${gradeInput} submitted for ${selectedStudent.studentName}`);
    handleCloseView();
  };

  const handleEditSubmit = () => {
    if (!gradeInput) {
      alert('Please enter a grade');
      return;
    }

    setStudentAssignments(prev => 
      prev.map(assignment => 
        assignment.id === editAssignment.id 
          ? { 
              ...assignment, 
              grade: gradeInput,
              obtainedMarks: marksInput,
              teacherFeedback: feedbackInput
            }
          : assignment
      )
    );

    alert(`Grade updated to ${gradeInput} for ${editAssignment.studentName}`);
    handleCloseEdit();
  };

  const handleDeleteAssignment = (assignmentId) => {
    if (window.confirm('Are you sure you want to delete this assignment record?')) {
      setStudentAssignments(prev => 
        prev.filter(assignment => assignment.id !== assignmentId)
      );
      alert('Assignment record deleted successfully!');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not submitted';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    return status === 'submitted' ? 'sub-status-submitted' : 'sub-status-not-submitted';
  };

  const getGradeBadge = (grade) => {
    if (!grade) return 'sub-grade-pending';
    if (grade === 'A' || grade === 'A+') return 'sub-grade-excellent';
    if (grade === 'A-' || grade === 'B+') return 'sub-grade-good';
    if (grade === 'B' || grade === 'B-') return 'sub-grade-average';
    return 'sub-grade-poor';
  };

  return (
    <div className="sub-container">
      {/* Header */}
      <motion.div
        className="sub-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="sub-heading">Student Assignments</h1>
        <div className="sub-button-group">
          <motion.button
            className="sub-btn sub-btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={18} />
            Create New Assignment
          </motion.button>
          <motion.button
            className="sub-btn sub-btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell size={18} />
            Set Reminder
          </motion.button>
        </div>
      </motion.div>

      {/* Student Tracker Section */}
      <motion.div
        className="sub-tracker-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="sub-tracker-header">
          <h2 className="sub-tracker-heading">
            <BarChart3 size={24} className="sub-heading-icon" />
            Student Assignment Tracker
          </h2>
          <div className="sub-tracker-stats">
            <div className="sub-stat-card">
              <FileText size={20} className="sub-stat-icon" />
              <div className="sub-stat-content">
                <span className="sub-stat-number">{studentAssignments.length}</span>
                <span className="sub-stat-label">Total</span>
              </div>
            </div>
            <div className="sub-stat-card">
              <CheckCircle size={20} className="sub-stat-icon" />
              <div className="sub-stat-content">
                <span className="sub-stat-number">{studentAssignments.filter(a => a.status === 'submitted').length}</span>
                <span className="sub-stat-label">Submitted</span>
              </div>
            </div>
            <div className="sub-stat-card">
              <Clock size={20} className="sub-stat-icon" />
              <div className="sub-stat-content">
                <span className="sub-stat-number">{studentAssignments.filter(a => a.status === 'not-submitted').length}</span>
                <span className="sub-stat-label">Pending</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="sub-tabs">
          <motion.button
            className={`sub-tab ${activeTab === 'all' ? 'sub-tab-active' : ''}`}
            onClick={() => setActiveTab('all')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FileText size={18} />
            All Assignments
          </motion.button>
          <motion.button
            className={`sub-tab ${activeTab === 'submitted' ? 'sub-tab-active' : ''}`}
            onClick={() => setActiveTab('submitted')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <CheckCircle size={18} />
            Submitted
          </motion.button>
          <motion.button
            className={`sub-tab ${activeTab === 'not-submitted' ? 'sub-tab-active' : ''}`}
            onClick={() => setActiveTab('not-submitted')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Clock size={18} />
            Not Submitted
          </motion.button>
        </div>

        {/* Student Assignments Grid */}
        <div className="sub-assignments-grid">
          {filteredAssignments.map((assignment, index) => (
            <motion.div
              key={assignment.id}
              className="sub-assignment-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="sub-card-content">
                <div className="sub-card-left">
                  <div className="sub-student-avatar">
                    <User size={24} />
                  </div>
                  <div className="sub-student-info">
                    <h3 className="sub-student-name">{assignment.studentName}</h3>
                    <div className="sub-student-details">
                      <span className="sub-class-info">
                        <Users size={14} />
                        Class {assignment.class} - {assignment.section}
                      </span>
                      <span className="sub-subject-info">
                        <BookMarked size={14} />
                        {assignment.subject}
                      </span>
                    </div>
                    <div className="sub-assignment-details">
                      <span className="sub-assignment-title">{assignment.assignmentTitle}</span>
                      <span className="sub-due-date">
                        <Calendar size={14} />
                        Due: {formatDate(assignment.dueDate)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="sub-card-right">
                  <div className="sub-status-section">
                    <span className={`sub-status-badge ${getStatusBadge(assignment.status)}`}>
                      {assignment.status === 'submitted' ? 'Submitted' : 'Pending'}
                    </span>
                    {assignment.grade && (
                      <span className={`sub-grade-badge ${getGradeBadge(assignment.grade)}`}>
                        {assignment.grade}
                      </span>
                    )}
                  </div>
                  
                  <div className="sub-action-buttons">
                    <motion.button
                      className="sub-btn-action sub-btn-view"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleViewStudent(assignment)}
                      title="View Assignment"
                    >
                      <Eye size={18} />
                    </motion.button>
                    {assignment.status === 'submitted' && (
                      <motion.button
                        className="sub-btn-action sub-btn-edit"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleOpenEdit(assignment)}
                        title="Edit Grade"
                      >
                        <Edit3 size={18} />
                      </motion.button>
                    )}
                    <motion.button
                      className="sub-btn-action sub-btn-delete"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDeleteAssignment(assignment.id)}
                      title="Delete Record"
                    >
                      <Trash2 size={18} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredAssignments.length === 0 && (
          <motion.div
            className="sub-empty-state"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FileText size={48} className="sub-empty-icon" />
            <h3>No Assignments Found</h3>
            <p>No assignments match the current filter</p>
          </motion.div>
        )}
      </motion.div>

      {/* Student Assignment View Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            className="sub-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseView}
          >
            <motion.div
              className="sub-modal sub-modal-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sub-modal-header">
                <h2 className="sub-modal-title">
                  <FileText size={24} className="sub-modal-icon" />
                  {selectedStudent.assignmentTitle}
                </h2>
                <motion.button
                  className="sub-btn-close"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleCloseView}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="sub-modal-content">
                <div className="sub-details-section">
                  <h3 className="sub-section-title">
                    <User size={20} className="sub-section-icon" />
                    Student Information
                  </h3>
                  <div className="sub-details-grid">
                    <div className="sub-detail-item">
                      <span className="sub-detail-label">Name:</span>
                      <span className="sub-detail-value">{selectedStudent.studentName}</span>
                    </div>
                    <div className="sub-detail-item">
                      <span className="sub-detail-label">Class & Section:</span>
                      <span className="sub-detail-value">Class {selectedStudent.class} - Section {selectedStudent.section}</span>
                    </div>
                    <div className="sub-detail-item">
                      <span className="sub-detail-label">Subject:</span>
                      <span className="sub-detail-value">{selectedStudent.subject}</span>
                    </div>
                    <div className="sub-detail-item">
                      <span className="sub-detail-label">Due Date:</span>
                      <span className="sub-detail-value">{formatDate(selectedStudent.dueDate)}</span>
                    </div>
                    <div className="sub-detail-item">
                      <span className="sub-detail-label">Status:</span>
                      <span className={`sub-detail-value sub-status-badge ${getStatusBadge(selectedStudent.status)}`}>
                        {selectedStudent.status === 'submitted' ? 'Submitted' : 'Not Submitted'}
                      </span>
                    </div>
                    {selectedStudent.submittedDate && (
                      <div className="sub-detail-item">
                        <span className="sub-detail-label">Submitted Date:</span>
                        <span className="sub-detail-value">{formatDate(selectedStudent.submittedDate)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {selectedStudent.files && selectedStudent.files.length > 0 && (
                  <div className="sub-files-section">
                    <h3 className="sub-section-title">
                      <FileText size={20} className="sub-section-icon" />
                      Submitted Files
                    </h3>
                    <div className="sub-files-list">
                      {selectedStudent.files.map((file, index) => (
                        <div key={index} className="sub-file-item">
                          <span className="sub-file-name">
                            <FileText size={16} />
                            {file}
                          </span>
                          <motion.button
                            className="sub-btn-download"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => alert(`Downloading ${file}`)}
                          >
                            <Download size={16} />
                            Download
                          </motion.button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="sub-grading-section">
                  <h3 className="sub-section-title">
                    <Award size={20} className="sub-section-icon" />
                    Grading
                  </h3>
                  <div className="sub-grade-inputs">
                    <div className="sub-input-group">
                      <label className="sub-input-label">Grade</label>
                      <input
                        type="text"
                        value={gradeInput}
                        onChange={(e) => setGradeInput(e.target.value)}
                        className="sub-input-field"
                        placeholder="Enter grade (A, B, C, etc.)"
                      />
                    </div>
                    <div className="sub-input-group">
                      <label className="sub-input-label">Obtained Marks</label>
                      <input
                        type="number"
                        value={marksInput}
                        onChange={(e) => setMarksInput(e.target.value)}
                        className="sub-input-field"
                        placeholder={`Out of ${selectedStudent.totalMarks}`}
                        max={selectedStudent.totalMarks}
                      />
                    </div>
                  </div>
                  
                  <div className="sub-input-group">
                    <label className="sub-input-label">Teacher Feedback</label>
                    <textarea
                      value={feedbackInput}
                      onChange={(e) => setFeedbackInput(e.target.value)}
                      className="sub-input-field sub-textarea"
                      placeholder="Enter your feedback for the student..."
                      rows="4"
                    />
                  </div>

                  <motion.button
                    className="sub-btn sub-btn-primary sub-btn-submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleGradeSubmit}
                    disabled={!gradeInput}
                  >
                    <Save size={18} />
                    {selectedStudent.grade ? 'Update Grade' : 'Submit Grade'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Grade Modal */}
      <AnimatePresence>
        {editAssignment && (
          <motion.div
            className="sub-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseEdit}
          >
            <motion.div
              className="sub-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sub-modal-header">
                <h2 className="sub-modal-title">
                  <Edit3 size={24} className="sub-modal-icon" />
                  Edit Grade
                </h2>
                <motion.button
                  className="sub-btn-close"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleCloseEdit}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="sub-modal-content">
                <div className="sub-edit-info">
                  <p><strong>Student:</strong> {editAssignment.studentName}</p>
                  <p><strong>Assignment:</strong> {editAssignment.assignmentTitle}</p>
                  <p><strong>Total Marks:</strong> {editAssignment.totalMarks}</p>
                </div>

                <div className="sub-grade-inputs">
                  <div className="sub-input-group">
                    <label className="sub-input-label">Grade</label>
                    <input
                      type="text"
                      value={gradeInput}
                      onChange={(e) => setGradeInput(e.target.value)}
                      className="sub-input-field"
                      placeholder="Enter grade (A, B, C, etc.)"
                    />
                  </div>
                  <div className="sub-input-group">
                    <label className="sub-input-label">Obtained Marks</label>
                    <input
                      type="number"
                      value={marksInput}
                      onChange={(e) => setMarksInput(e.target.value)}
                      className="sub-input-field"
                      placeholder={`Out of ${editAssignment.totalMarks}`}
                      max={editAssignment.totalMarks}
                    />
                  </div>
                </div>
                
                <div className="sub-input-group">
                  <label className="sub-input-label">Teacher Feedback</label>
                  <textarea
                    value={feedbackInput}
                    onChange={(e) => setFeedbackInput(e.target.value)}
                    className="sub-input-field sub-textarea"
                    placeholder="Enter your feedback for the student..."
                    rows="3"
                  />
                </div>

                <div className="sub-modal-actions">
                  <motion.button
                    className="sub-btn sub-btn-secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCloseEdit}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    className="sub-btn sub-btn-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleEditSubmit}
                    disabled={!gradeInput}
                  >
                    <Save size={18} />
                    Update Grade
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .sub-container {
          font-family: 'Roboto', sans-serif;
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
          background: #f8f9fa;
          min-height: 100vh;
        }

        /* Header Styles */
        .sub-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding: 25px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .sub-heading {
          color: #4a6a27;
          font-size: 2.5rem;
          font-weight: 700;
          margin: 0;
        }

        .sub-button-group {
          display: flex;
          gap: 15px;
        }

        .sub-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Roboto', sans-serif;
        }

        .sub-btn-primary {
          background: #8CC63F;          color: white;
        }

        .sub-btn-primary:hover {
          background: #3a5520;
        }

        .sub-btn-secondary {
          background: transparent;
          color: #4a6a27;
          border: 2px solid #4a6a27;
        }

        .sub-btn-secondary:hover {
          background: rgba(74, 106, 39, 0.1);
        }

        /* Student Tracker Styles */
        .sub-tracker-section {
          background: white;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .sub-tracker-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .sub-tracker-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #4a6a27;
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
        }

        .sub-heading-icon {
          color: #4a6a27;
        }

        .sub-tracker-stats {
          display: flex;
          gap: 15px;
        }

        .sub-stat-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #f8f9fa;
          padding: 16px;
          border-radius: 12px;
          border: 1px solid #e0e0e0;
          min-width: 120px;
        }

        .sub-stat-icon {
          color: #4a6a27;
        }

        .sub-stat-content {
          display: flex;
          flex-direction: column;
        }

        .sub-stat-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: #4a6a27;
          line-height: 1;
        }

        .sub-stat-label {
          font-size: 0.8rem;
          color: #666;
          font-weight: 600;
        }

        /* Tabs */
        .sub-tabs {
          display: flex;
          border-bottom: 2px solid #e0e0e0;
          margin-bottom: 25px;
          gap: 5px;
        }

        .sub-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: none;
          border: none;
          font-size: 1rem;
          font-weight: 600;
          color: #666;
          cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          border-radius: 8px 8px 0 0;
        }

        .sub-tab-active {
          color: #4a6a27;
          border-bottom-color: #4a6a27;
          background: rgba(74, 106, 39, 0.05);
        }

        .sub-tab svg {
          color: currentColor;
        }

        /* Student Assignments Grid */
        .sub-assignments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(450px, 1fr));
          gap: 20px;
        }

        .sub-assignment-card {
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          padding: 20px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .sub-assignment-card:hover {
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
          border-color: #4a6a27;
        }

        .sub-card-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
        }

        .sub-card-left {
          display: flex;
          gap: 15px;
          flex: 1;
        }

        .sub-student-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: rgba(74, 106, 39, 0.1);
          border-radius: 50%;
          color: #4a6a27;
          flex-shrink: 0;
        }

        .sub-student-info {
          flex: 1;
        }

        .sub-student-name {
          color: #333;
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0 0 8px 0;
        }

        .sub-student-details {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 12px;
        }

        .sub-class-info,
        .sub-subject-info {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #666;
          font-size: 0.9rem;
        }

        .sub-assignment-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sub-assignment-title {
          color: #333;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .sub-due-date {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #d35400;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .sub-card-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
        }

        .sub-status-section {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 6px;
        }

        .sub-status-badge {
          padding: 6px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .sub-status-submitted {
          background: #d4edda;
          color: #155724;
        }

        .sub-status-not-submitted {
          background: #f8d7da;
          color: #721c24;
        }

        .sub-grade-badge {
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 0.7rem;
          font-weight: 700;
          color: white;
        }

        .sub-grade-excellent {
          background: #27ae60;
        }

        .sub-grade-good {
          background: #2ecc71;
        }

        .sub-grade-average {
          background: #f39c12;
        }

        .sub-grade-poor {
          background: #e74c3c;
        }

        .sub-action-buttons {
          display: flex;
          gap: 8px;
        }

        .sub-btn-action {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          padding: 8px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .sub-btn-view {
          color: #3498db;
          background: rgba(52, 152, 219, 0.1);
        }

        .sub-btn-view:hover {
          background: rgba(52, 152, 219, 0.2);
        }

        .sub-btn-edit {
          color: #f39c12;
          background: rgba(243, 156, 18, 0.1);
        }

        .sub-btn-edit:hover {
          background: rgba(243, 156, 18, 0.2);
        }

        .sub-btn-delete {
          color: #e74c3c;
          background: rgba(231, 76, 60, 0.1);
        }

        .sub-btn-delete:hover {
          background: rgba(231, 76, 60, 0.2);
        }

        /* Empty State */
        .sub-empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #666;
        }

        .sub-empty-icon {
          color: #4a6a27;
          margin-bottom: 20px;
        }

        /* Modal Styles */
        .sub-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 2000;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .sub-modal {
          background: white;
          border-radius: 16px;
          width: 90%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .sub-modal-lg {
          max-width: 700px;
        }

        .sub-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          border-bottom: 1px solid #e0e0e0;
          background: #f8f9fa;
          border-radius: 16px 16px 0 0;
        }

        .sub-modal-title {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #4a6a27;
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .sub-modal-icon {
          color: #4a6a27;
        }

        .sub-btn-close {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: #666;
          padding: 8px;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .sub-btn-close:hover {
          background: rgba(0, 0, 0, 0.1);
        }

        .sub-modal-content {
          padding: 24px;
        }

        /* Section Styles */
        .sub-section-title {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #4a6a27;
          margin-bottom: 20px;
          border-bottom: 2px solid #4a6a27;
          padding-bottom: 8px;
          font-size: 1.2rem;
        }

        .sub-section-icon {
          color: #4a6a27;
        }

        .sub-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 25px;
        }

        .sub-detail-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sub-detail-label {
          font-weight: 600;
          color: #333;
          font-size: 0.9rem;
        }

        .sub-detail-value {
          color: #666;
        }

        /* Files Section */
        .sub-files-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 25px;
        }

        .sub-file-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: #f8f9fa;
          border-radius: 8px;
          border: 1px solid #e0e0e0;
        }

        .sub-file-name {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 500;
          color: #333;
        }

        .sub-btn-download {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #8CC63F;          color: white;
          border: none;
          padding: 8px 12px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.8rem;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .sub-btn-download:hover {
          background: #3a5520;
        }

        /* Grading Section */
        .sub-grade-inputs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 20px;
        }

        .sub-input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }

        .sub-input-label {
          font-weight: 600;
          color: #333;
          font-size: 0.9rem;
        }

        .sub-input-field {
          padding: 12px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          font-family: 'Roboto', sans-serif;
          transition: border-color 0.3s ease;
        }

        .sub-input-field:focus {
          outline: none;
          border-color: #4a6a27;
        }

        .sub-textarea {
          resize: vertical;
          min-height: 80px;
        }

        .sub-btn-submit {
          width: 100%;
          margin-top: 16px;
        }

        /* Edit Info */
        .sub-edit-info {
          background: #f8f9fa;
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 20px;
          border-left: 4px solid #4a6a27;
        }

        .sub-edit-info p {
          margin: 8px 0;
          color: #333;
        }

        .sub-modal-actions {
          display: flex;
          gap: 12px;
          margin-top: 24px;
        }

        .sub-modal-actions .sub-btn {
          flex: 1;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .sub-container {
            padding: 10px;
          }

          .sub-header {
            flex-direction: column;
            gap: 20px;
            text-align: center;
            padding: 20px;
          }

          .sub-heading {
            font-size: 2rem;
          }

          .sub-button-group {
            flex-direction: column;
            width: 100%;
          }

          .sub-btn {
            width: 100%;
            justify-content: center;
          }

          .sub-tracker-header {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }

          .sub-tracker-stats {
            flex-direction: column;
            width: 100%;
          }

          .sub-stat-card {
            justify-content: center;
          }

          .sub-tabs {
            flex-direction: column;
          }

          .sub-assignments-grid {
            grid-template-columns: 1fr;
          }

          .sub-card-content {
            flex-direction: column;
            gap: 15px;
          }

          .sub-card-right {
            align-items: stretch;
            width: 100%;
          }

          .sub-status-section {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }

          .sub-action-buttons {
            justify-content: center;
          }

          .sub-details-grid {
            grid-template-columns: 1fr;
          }

          .sub-grade-inputs {
            grid-template-columns: 1fr;
          }

          .sub-modal {
            width: 95%;
            margin: 10px;
          }

          .sub-modal-header {
            padding: 20px;
          }

          .sub-modal-content {
            padding: 20px;
          }

          .sub-modal-actions {
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .sub-heading {
            font-size: 1.8rem;
          }

          .sub-tracker-heading {
            font-size: 1.5rem;
          }

          .sub-modal-title {
            font-size: 1.3rem;
          }

          .sub-file-item {
            flex-direction: column;
            gap: 10px;
            align-items: flex-start;
          }

          .sub-btn-download {
            align-self: stretch;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default SubAssignment;