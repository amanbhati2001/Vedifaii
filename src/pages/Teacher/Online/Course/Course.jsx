import React from 'react';
import { motion } from 'framer-motion';

const Courses = () => {
  const courses = [
    {
      id: 1,
      courseNumber: 'Course 01',
      name: 'Advanced Mathematics',
      earnings: '₹45,600',
      students: 124,
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      courseNumber: 'Course 02',
      name: 'Science Fundamentals',
      earnings: '₹38,200',
      students: 98,
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      courseNumber: 'Course 03',
      name: 'English Literature',
      earnings: '₹32,800',
      students: 87,
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=200&fit=crop'
    },
    {
      id: 4,
      courseNumber: 'Course 04',
      name: 'Computer Programming',
      earnings: '₹52,100',
      students: 156,
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop'
    },
    {
      id: 5,
      courseNumber: 'Course 05',
      name: 'Social Studies',
      earnings: '₹28,500',
      students: 76,
      image: 'https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?w=300&h=200&fit=crop'
    },
    {
      id: 6,
      courseNumber: 'Course 06',
      name: 'Art & Design',
      earnings: '₹35,900',
      students: 92,
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop'
    }
  ];

  const handleViewInfo = (courseId) => {
    alert(`Redirecting to course details for course ${courseId}`);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: index % 2 === 0 ? -50 : 50
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="cou-container">
      {/* Header */}
      <motion.div
        className="cou-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="cou-title">Courses</h1>
      </motion.div>

      {/* Courses Grid */}
      <motion.div
        className="cou-courses-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            className="cou-course-card"
            custom={index}
            variants={cardVariants}
            whileHover={{
              y: -8,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
          >
            <div className="cou-course-content">
              {/* Left Side - Content */}
              <div className="cou-course-info">
                <div className="cou-course-number">{course.courseNumber}</div>
                <h3 className="cou-course-name">{course.name}</h3>

                <div className="cou-course-details">
                  <div className="cou-detail-item">
                    <span className="cou-detail-label">Earnings:</span>
                    <span className="cou-detail-value">{course.earnings}</span>
                  </div>
                  <div className="cou-detail-separator">|</div>
                  <div className="cou-detail-item">
                    <span className="cou-detail-label">Enrollments:</span>
                    <span className="cou-detail-value">{course.students}</span>
                  </div>
                </div>

                <motion.button
                  className="cou-view-btn"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "#3a5520"
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleViewInfo(course.id)}
                >
                  View Info
                </motion.button>
              </div>

              {/* Right Side - Image */}
              <motion.div
                className="cou-course-image"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={course.image}
                  alt={course.name}
                  className="cou-image"
                />
                <div className="cou-image-overlay"></div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <style jsx>{`
        .cou-container {
          font-family: 'Roboto', sans-serif;
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
          background: #f8f9fa;
          min-height: 100vh;
        }

        /* Header */
        .cou-header {
          background: white;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          text-align: center;
        }

        .cou-title {
          color: #4a6a27;
          font-size: 2.5rem;
          font-weight: 700;
          margin: 0;
        }

        /* Courses Grid */
        .cou-courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 24px;
        }

        .cou-course-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border: 1px solid #eaeaea;
          transition: all 0.3s ease;
          min-height: 180px;
        }

        .cou-course-card:hover {
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
          border-color: #4a6a27;
        }

        /* Flex layout for all screens */
        .cou-course-content {
          display: flex;
          height: 100%;
          min-height: 180px;
        }

        /* Left Side - Content */
        .cou-course-info {
          flex: 0 0 50%;
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .cou-course-number {
          font-size: 0.85rem;
          font-weight: 700;
          color: #4a6a27;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }

        .cou-course-name {
          color: #2c3e50;
          font-size: 1.3rem;
          font-weight: 700;
          margin: 0 0 16px 0;
          line-height: 1.3;
          flex: 1;
        }

        .cou-course-details {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 16px 0;
          flex-wrap: wrap;
        }

        .cou-detail-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .cou-detail-label {
          font-size: 0.85rem;
          color: #666;
          font-weight: 500;
        }

        .cou-detail-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: #4a6a27;
        }

        .cou-detail-separator {
          color: #ddd;
          font-weight: 300;
        }

        .cou-view-btn {
          padding: 12px 20px;
          background: #8CC63F;          color: white;
          border: none;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          margin-top: 8px;
        }

        .cou-view-btn:hover {
          background: #3a5520;
        }

        /* Right Side - Image */
        .cou-course-image {
          width: 160px;
          flex-shrink: 0;
          overflow: hidden;
          position: relative;
          border-left: 1px solid #f0f0f0;
        }

        .cou-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .cou-image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(74, 106, 39, 0.1) 0%,
            rgba(74, 106, 39, 0.05) 100%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .cou-course-image:hover .cou-image-overlay {
          opacity: 1;
        }

        /* Responsive Design - Always Flex */
        @media (max-width: 768px) {
          .cou-container {
            padding: 15px;
          }

          .cou-courses-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .cou-course-content {
            min-height: 160px;
          }

          .cou-course-image {
            width: 100%;
          }

          .cou-course-info {
            padding: 20px;
          }

          .cou-title {
            font-size: 2rem;
          }

          .cou-course-name {
            font-size: 1.2rem;
            margin: 8px 0;
          }

          .cou-course-details {
            margin: 12px 0;
            gap: 8px;
          }

          .cou-detail-item {
            flex-direction: row;
            gap: 4px;
          }

          .cou-detail-label {
            font-size: 0.8rem;
          }

          .cou-detail-value {
            font-size: 0.85rem;
          }

          .cou-view-btn {
            padding: 10px 16px;
            font-size: 0.85rem;
          }
            .cou-course-card{
height:200px;}
        }

        @media (max-width: 480px) {
          .cou-header {
            padding: 20px;
            margin-bottom: 20px;
          }
.cou-course-card{
height:220px;}
          .cou-title {
            font-size: 1.8rem;
          }

          .cou-courses-grid {
            gap: 16px;
          }

          .cou-course-content {
            min-height: 150px;
          }

          .cou-course-info {
            padding: 16px;
          }

          .cou-course-image {
            width: 100%;
          }

          .cou-course-name {
            font-size: 1.1rem;
            margin: 6px 0;
          }

          .cou-course-details {
            margin: 10px 0;
            gap: 6px;
          }

          .cou-detail-label {
            font-size: 0.75rem;
          }

          .cou-detail-value {
            font-size: 0.8rem;
          }

          .cou-view-btn {
            padding: 8px 12px;
            font-size: 0.8rem;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .cou-courses-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .cou-course-card{
height:290px;}
          .cou-course-content {
            min-height: 200px;
          }

          .cou-course-image {
            width: 100%;
          }
        }

        @media (min-width: 1025px) and (max-width: 1200px) {
          .cou-course-content {
            min-height: 190px;
          }

          .cou-course-image {
            width: 100%;
          }
            .cou-course-card
 {
    height: 290px;
}
        }
        @media (min-width: 1201px) {
          .cou-course-content {
            min-height: 180px;
          }
         .cou-course-card
 {
    height: 260px;
}
          .cou-course-image {
           width: 100%;
          }
        }

        /* Extra small screens */
        @media (max-width: 360px) {
          .cou-course-content {
            min-height: 140px;
          }
.cou-course-card{
height:210px;}
          .cou-course-image {
           width: 100%;
          }

          .cou-course-info {
            padding: 12px;
          }

          .cou-course-name {
            font-size: 1rem;
          }

          .cou-course-details {
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
          }

          .cou-detail-separator {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Courses;