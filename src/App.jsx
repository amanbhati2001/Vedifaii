import React from "react";
import { Routes, Route } from "react-router-dom";
import Welcome from "./component/welcome/Welcome";
import Login from "./component/login/Login";
import OTP from "./component/OTP/OTP";
import Select from "./component/Selection/Selection";
import Log from "./pages/Teacher/Log/Log";
import One from "./pages/Teacher/Test/One/One";
import Second from "./pages/Teacher/Test/Second/Second";
import EthicStart from "./pages/Teacher/Test/Ethic/Ethic";
import EthicTimeout from "./pages/Teacher/Test/Time-out/Time";
import EthicMCQ from "./pages/Teacher/Test/MCQ/MCQ";
import SubmitPage from "./pages/Teacher/Test/Submit/Submit";
import Fail from "./pages/Teacher/Test/Result/Fail/Fail";
import Pass from "./pages/Teacher/Test/Result/Pass/Pass";
// import Profile from "./pages/Teacher/Profile/Profile";
import Profile from "./pages/Teacher/Online/Profile/Profile";

import ProfileReview from "./pages/Teacher/Profile/Profilereview/ProfileReview";
import TeacherProfile from "./pages/Teacher/online/profile/profile";
import Notification from "./pages/Teacher/Offline/Notification/Notification";
import ChatProfile from "./pages/Teacher/Chat/ChatProfile/ChatProfile";
import Schedule from "./pages/Teacher/Schedule/Schedule";
import StudentDetails from "./pages/Teacher/Offline/Student-Details/details";
import Payment from "./pages/Teacher/Offline/payment/Payment";
import TimingAdjustment from "./pages/Teacher/Offline/Timing/Timing";
import Calendar from "./component/Calendar/Calendar";
import StudentProfile from "./component/Info/Info";
import "./App.css";
import OnlineTeacher from "./pages/Teacher/Online/Profile/Profile";
import LiveLecture from "./pages/Teacher/Online/Lectures/Lectures";
import Assignment from "./pages/Teacher/Online/Assignment/Assignment";
import SubAssignment from "./pages/Teacher/Online/Assignment/SubAssignment";
import Attendance from "./pages/Teacher/Online/Attendance/Attendance";
import Performance from "./pages/Teacher/Online/Performance/Performance";
import Courses from "./pages/Teacher/Online/Course/Course";
import InfoCourses from "./pages/Teacher/Online/Course/InfoCourse";
import UploadLecture from "./pages/Teacher/Online/Upload/Upload";
import ExamApp from "./pages/Teacher/Online/Quiz/Quiz";
import Permissions from "./pages/Teacher/Online/Permission/Permission";
import Enroll from "./pages/Teacher/Online/Student/Student";
import ParentProfile from "./pages/Parent/Profile/Profile";
import EnrolledClasses from "./pages/Parent/Enroll/Enrolled";
import Recharge from "./pages/Parent/Payment/Recharge";
import PRequest from "./pages/Parent/Permission/Request";
import StudentPerformance from "./pages/Parent/Performance/Student-Performance";
import CourseViewDashboard from "./pages/Parent/Performance/ViewCourse";
import StudentOnline from "./pages/Student/Online/Profile/Profile";
// import StudentOnline from "./pages/Student/Online/Profile/Profile";


import StudentLog from "./pages/Student/Log/Log";
import StudentOffline from "./pages/Student/Offline/Profile";
import AssignmentSubmit from "./pages/Student/Online/Assignment/sub-assignment";
import StudentQuizApp from "./pages/Student/Online/Quiz/Quiz";
import MyGrades from "./pages/Student/Online/Grade/Grade";
import DownloadCenter from "./pages/Student/Online/Download/Download";
import AITutor from "./pages/Student/Online/AI/AI";
import Admin from "./Admin/Admin";
import Reels from "./pages/Teacher/Reels/Reels";
import Ram from "./pages/RelationshipManager/Ram";
import ReelFeedPage from "./pages/Teacher/Online/Profile/Reels/Reelss";
import ReelCreator from "./pages/Teacher/Online/Profile/Reels/Reelss";
import TeacherGrowth from "./pages/Teacher/Online/Profile/Growth/TeacherGrowth";
import Home from "./pages/Teacher/Reels/Detail/Detail";
import Videos from "./pages/Teacher/Online/Profile/Reels/Reelss";
import Growth from "./pages/Teacher/Online/Profile/Growth/TeacherGrowth";
import Classes from "./pages/Teacher/Chat/ChatProfile/ChatProfile";




function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/select" element={<Select />} />
        <Route path="/teacher-login" element={<Log />} />
        <Route path="/test-one" element={<One />} />
        <Route path="/test-second" element={<Second />} />
        <Route path="/Start-test" element={<EthicStart />} />
        <Route path="/time-out" element={<EthicTimeout />} />
        <Route path="/mcq" element={<EthicMCQ />} />
        <Route path="/submitted" element={<SubmitPage />} />
        <Route path="/result" element={<Pass />} />
        <Route path="/pass" element={<Fail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile-review" element={<ProfileReview />} />
        <Route path="/reels" element={<Reels />} />
        <Route path="/teacher-profile" element={<TeacherProfile />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/chat-profile" element={<ChatProfile />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/details" element={<StudentDetails />} />
        <Route path="/request" element={<TimingAdjustment />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/view-student" element={<StudentProfile />} />
        <Route path="/online-teacher" element={<OnlineTeacher />} />
        <Route path="/live-lectures" element={<LiveLecture />} />
        <Route path="/assignment" element={<Assignment />} />
        <Route path="/student-assignment" element={<SubAssignment />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/performances" element={<Performance />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/infocourses" element={<InfoCourses />} />
        <Route path="/upload" element={<UploadLecture />} />
        <Route path="/exam" element={<ExamApp />} />
        <Route path="/enroll" element={<Enroll />} />
        <Route path="/permission" element={<Permissions />} />
        <Route path="/parent-profile" element={<ParentProfile />} />
        <Route path="/enrolled-classes" element={<EnrolledClasses />} />
        <Route path="/recharge" element={<Recharge />} />
        <Route path="/parent-request" element={<PRequest />} />
        <Route path="/student-performance" element={<StudentPerformance />} />
        <Route path="/view-course" element={<CourseViewDashboard />} />
        <Route path="/student-online" element={<StudentOnline />} />
        <Route path="/student-Log" element={<StudentLog />} />
        <Route path="/student-offline" element={<StudentOffline />} />
        <Route path="/submit-assignment" element={<AssignmentSubmit />} />
        <Route path="/tests-quizzes" element={<StudentQuizApp />} />
        <Route path="/my-grades" element={<MyGrades />} />
        <Route path="/downloads" element={<DownloadCenter />} />
        <Route path="/ai-tutor" element={<AITutor />} />
        <Route path="/ram/*" element={<Ram />} />
        <Route path="/admin/*" element={<Admin />} />

        


        <Route path="/" element={<ReelFeedPage />} />
        <Route path="/create" element={<ReelCreator />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/growth" element={<TeacherGrowth />} />
        <Route path="/home" element={<Home />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/Growth" element={<Growth />} />
        <Route path="/classes" element={<Classes />} />

      </Routes>
    </>
  );
}

export default App;
