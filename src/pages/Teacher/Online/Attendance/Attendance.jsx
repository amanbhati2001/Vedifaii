import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Filter, 
  Download,
  Calendar,
  CheckCircle,
  XCircle
} from 'lucide-react';

const Attendance = () => {
  const [selectedClass, setSelectedClass] = useState('10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  // Sample students data with real profile images
  const students = [
    {
      id: 1,
      name: 'Rahul Sharma',
      class: '10',
      section: 'A',
      profilePic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rollNo: '101',
      attendance: true
    },
    {
      id: 2,
      name: 'Priya Patel',
      class: '10',
      section: 'A',
      profilePic: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rollNo: '102',
      attendance: false
    },
    {
      id: 3,
      name: 'Amit Kumar',
      class: '10',
      section: 'A',
      profilePic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      rollNo: '103',
      attendance: true
    },
    {
      id: 4,
      name: 'Sneha Gupta',
      class: '10',
      section: 'A',
      profilePic: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rollNo: '104',
      attendance: true
    },
    {
      id: 5,
      name: 'Vikram Singh',
      class: '10',
      section: 'B',
      profilePic: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rollNo: '105',
      attendance: false
    },
    {
      id: 6,
      name: 'Neha Reddy',
      class: '11',
      section: 'A',
      profilePic: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&h=100&fit=crop&crop=face',
      rollNo: '201',
      attendance: true
    }
  ];

  // Filter students based on selections
  const filteredStudents = students.filter(student => 
    student.class === selectedClass && 
    student.section === selectedSection
  );

  const [attendanceRecords, setAttendanceRecords] = useState(
    filteredStudents.map(student => ({
      ...student,
      attendance: student.attendance
    }))
  );

  const toggleAttendance = (studentId) => {
    setAttendanceRecords(prev => 
      prev.map(student => 
        student.id === studentId 
          ? { ...student, attendance: !student.attendance }
          : student
      )
    );
  };

  const classes = ['10', '11', '12'];
  const sections = ['A', 'B', 'C'];
  const subjects = ['Mathematics', 'Science', 'English', 'Social Science'];

  const presentCount = attendanceRecords.filter(student => student.attendance).length;
  const totalCount = attendanceRecords.length;

  const handleDownload = () => {
    // Create CSV content
    const headers = ['Roll No', 'Student Name', 'Class', 'Section', 'Status', 'Date'];
    const csvData = attendanceRecords.map(student => [
      student.rollNo,
      student.name,
      student.class,
      student.section,
      student.attendance ? 'Present' : 'Absent',
      attendanceDate
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance-class-${selectedClass}-section-${selectedSection}-${attendanceDate}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    alert('Attendance file downloaded successfully!');
  };

  return (
    <div className="att-container">
      {/* Header */}
      <motion.div
        className="att-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="att-header-content">
          <div className="att-title-section">
            <Users className="att-title-icon" />
            <h1 className="att-title">Student Attendance</h1>
          </div>
          <motion.button
            className="att-download-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownload}
          >
            <Download size={18} />
            Download CSV
          </motion.button>
        </div>

        {/* Summary */}
        <div className="att-summary">
          <div className="att-summary-item">
            <span className="att-summary-label">Total Students</span>
            <span className="att-summary-value">{totalCount}</span>
          </div>
          <div className="att-summary-item">
            <span className="att-summary-label">Present</span>
            <span className="att-summary-value att-present">{presentCount}</span>
          </div>
          <div className="att-summary-item">
            <span className="att-summary-label">Absent</span>
            <span className="att-summary-value att-absent">{totalCount - presentCount}</span>
          </div>
          <div className="att-summary-item">
            <span className="att-summary-label">Percentage</span>
            <span className="att-summary-value att-percentage">
              {totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0}%
            </span>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        className="att-filters"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="att-filters-title">
          <Filter size={18} />
          Filters
        </div>
        <div className="att-filters-grid">
          <div className="att-filter-group">
            <label className="att-filter-label">Class</label>
            <select 
              className="att-filter-select"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              {classes.map(cls => (
                <option key={cls} value={cls}>Class {cls}</option>
              ))}
            </select>
          </div>

          <div className="att-filter-group">
            <label className="att-filter-label">Section</label>
            <select 
              className="att-filter-select"
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
            >
              {sections.map(sec => (
                <option key={sec} value={sec}>Section {sec}</option>
              ))}
            </select>
          </div>

          <div className="att-filter-group">
            <label className="att-filter-label">Subject</label>
            <select 
              className="att-filter-select"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              {subjects.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          <div className="att-filter-group">
            <label className="att-filter-label">Date</label>
            <input
              type="date"
              className="att-filter-select"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
            />
          </div>
        </div>
      </motion.div>

      {/* Students List */}
      <motion.div
        className="att-students"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="att-students-header">
          <h3 className="att-students-title">
            Students - Class {selectedClass} {selectedSection}
          </h3>
          <span className="att-students-count">{totalCount} students</span>
        </div>

        <div className="att-students-list">
          <AnimatePresence>
            {attendanceRecords.map((student, index) => (
              <motion.div
                key={student.id}
                className="att-student-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: 'rgba(74, 106, 39, 0.02)' }}
              >
                <div className="att-student-info">
                  <img 
                    src={student.profilePic} 
                    alt={student.name}
                    className="att-student-avatar"
                  />
                  <div className="att-student-details">
                    <h4 className="att-student-name">{student.name}</h4>
                    <p className="att-student-meta">
                      Roll No: {student.rollNo} | Class {student.class}-{student.section}
                    </p>
                  </div>
                </div>

                <div className="att-attendance-toggle">
                  <motion.button
                    className={`att-toggle ${student.attendance ? 'att-toggle-active' : 'att-toggle-inactive'}`}
                    onClick={() => toggleAttendance(student.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="att-toggle-handle"
                      animate={{ x: student.attendance ? 18 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      {student.attendance ? (
                        <CheckCircle size={12} />
                      ) : (
                        <XCircle size={12} />
                      )}
                    </motion.div>
                  </motion.button>
                  <span className="att-toggle-status">
                    {student.attendance ? 'Present' : 'Absent'}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {attendanceRecords.length === 0 && (
          <motion.div 
            className="att-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Users size={48} className="att-empty-icon" />
            <h3>No Students Found</h3>
            <p>No students match the current filter criteria</p>
          </motion.div>
        )}
      </motion.div>

      <style jsx>{`
        .att-container {
          font-family: 'Roboto', sans-serif;
          padding: 20px;
          max-width: 1000px;
          margin: 0 auto;
          background: #f8f9fa;
          min-height: 100vh;
        }

        /* Header */
        .att-header {
          background: white;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .att-header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .att-title-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .att-title-icon {
          color: #4a6a27;
          size: 28px;
        }

        .att-title {
          color: #4a6a27;
          font-size: 1.8rem;
          font-weight: 600;
          margin: 0;
        }

        .att-download-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: #8CC63F;          color: white;
          border: none;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .att-download-btn:hover {
          background: #3a5520;
        }

        /* Summary */
        .att-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
          padding-top: 16px;
          border-top: 1px solid #eaeaea;
        }

        .att-summary-item {
          text-align: center;
        }

        .att-summary-label {
          display: block;
          font-size: 0.8rem;
          color: #666;
          margin-bottom: 4px;
          font-weight: 500;
        }

        .att-summary-value {
          font-size: 1.4rem;
          font-weight: 600;
          color: #333;
        }

        .att-present {
          color: #27ae60;
        }

        .att-absent {
          color: #e74c3c;
        }

        .att-percentage {
          color: #4a6a27;
        }

        /* Filters */
        .att-filters {
          background: white;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .att-filters-title {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #4a6a27;
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .att-filters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .att-filter-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .att-filter-label {
          font-size: 0.85rem;
          font-weight: 500;
          color: #555;
        }

        .att-filter-select {
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 0.9rem;
          background: white;
          transition: border-color 0.3s ease;
        }

        .att-filter-select:focus {
          outline: none;
          border-color: #4a6a27;
        }

        /* Students List */
        .att-students {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .att-students-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #eaeaea;
        }

        .att-students-title {
          color: #4a6a27;
          font-size: 1.2rem;
          font-weight: 600;
          margin: 0;
        }

        .att-students-count {
          background: #8CC63F;          color: white;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .att-students-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .att-student-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: #fafafa;
          border-radius: 8px;
          border: 1px solid #eee;
          transition: all 0.3s ease;
        }

        .att-student-info {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .att-student-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #eaeaea;
        }

        .att-student-details {
          flex: 1;
        }

        .att-student-name {
          color: #333;
          font-size: 1rem;
          font-weight: 600;
          margin: 0 0 4px 0;
        }

        .att-student-meta {
          color: #666;
          font-size: 0.8rem;
          margin: 0;
        }

        .att-attendance-toggle {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .att-toggle {
          position: relative;
          width: 44px;
          height: 24px;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .att-toggle-active {
          background: #27ae60;
        }

        .att-toggle-inactive {
          background: #e74c3c;
        }

        .att-toggle-handle {
          position: absolute;
          top: 2px;
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
        }

        .att-toggle-handle svg {
          color: currentColor;
        }

        .att-toggle-status {
          font-size: 0.8rem;
          font-weight: 500;
          color: #666;
          min-width: 60px;
        }

        /* Empty State */
        .att-empty {
          text-align: center;
          padding: 60px 20px;
          color: #666;
        }

        .att-empty-icon {
          color: #ccc;
          margin-bottom: 16px;
        }

        .att-empty h3 {
          color: #333;
          margin-bottom: 8px;
          font-weight: 600;
        }

        .att-empty p {
          margin: 0;
          font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .att-container {
            padding: 0px;
          }

          .att-header-content {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }

          .att-title-section {
            justify-content: center;
          }

          .att-download-btn {
            justify-content: center;
          }

          .att-summary {
            grid-template-columns: repeat(2, 1fr);
          }

          .att-filters-grid {
            grid-template-columns: 1fr;
          }

          .att-student-card {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }

          .att-attendance-toggle {
            justify-content: space-between;
          }
        }

        @media (max-width: 480px) {
          .att-summary {
             grid-template-columns: repeat(2, 1fr);
          }

          .att-title {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Attendance;