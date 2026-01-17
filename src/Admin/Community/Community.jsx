import React, { useState } from 'react';
import { Edit2, Trash2, Plus, X, Eye, ChevronLeft, ChevronRight, MessageSquare, Users, TrendingUp, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Community() {
  const [communities, setCommunities] = useState([
    { id: 1, name: 'Science Explorers', department: 'Science', grade: 'High School', subject: 'Biology', status: 'Active' },
    { id: 2, name: 'Robotics Club', department: 'Technology', grade: 'Middle School', subject: 'Robotics', status: 'Active' },
    { id: 3, name: 'Eco Warriors', department: 'Environmental Science', grade: 'High School', subject: 'Environmental Science', status: 'Active' },
    { id: 4, name: 'Debate Society', department: 'Humanities', grade: 'High School', subject: 'Debate', status: 'Inactive' },
    { id: 5, name: 'Mathletes', department: 'Mathematics', grade: 'High School', subject: 'Calculus', status: 'Active' },
  ]);

  const [projects, setProjects] = useState([
    { id: 1, title: 'Project Alpha', members: 2, deadline: '2024-05-15', progress: 75, status: 'In Progress' },
    { id: 2, title: 'Project Beta', members: 3, deadline: '2024-06-20', progress: 50, status: 'In Progress' },
    { id: 3, title: 'Project Gamma', members: 2, deadline: '2024-07-10', progress: 25, status: 'In Progress' },
    { id: 4, title: 'Project Delta', members: 2, deadline: '2024-08-05', progress: 90, status: 'Completed' },
  ]);

  const [activeModal, setActiveModal] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 1;

  const engagementData = [
    { month: 'Jan', engagement: 40 },
    { month: 'Feb', engagement: 50 },
    { month: 'Mar', engagement: 45 },
    { month: 'Apr', engagement: 60 },
    { month: 'May', engagement: 55 },
    { month: 'Jun', engagement: 75 },
  ];

  const contributorData = [
    { name: 'Ashish', contributions: 234 },
    { name: 'Amarnath Bannerjee', contributions: 189 },
    { name: 'Jaman ', contributions: 156 },
  ];

  const statusData = [
    { name: 'Active', value: 4, color: '#22c55e' },
    { name: 'Inactive', value: 1, color: '#9ca3af' },
  ];

  const openCommunityModal = (community = null) => {
    setSelectedItem(community);
    setFormData(community || {});
    setActiveModal('community');
  };

  const openProjectModal = (project = null) => {
    setSelectedItem(project);
    setFormData(project || {});
    setActiveModal('project');
  };

  const openViewModal = (item, type) => {
    setSelectedItem(item);
    setActiveModal(`view-${type}`);
  };

  const closeCommunityModal = () => {
    if (formData.name && formData.department) {
      if (selectedItem) {
        setCommunities(communities.map(c => c.id === selectedItem.id ? { ...formData, id: c.id } : c));
      } else {
        setCommunities([...communities, { ...formData, id: Date.now() }]);
      }
    }
    setActiveModal(null);
    setFormData({});
    setSelectedItem(null);
  };

  const closeProjectModal = () => {
    if (formData.title && formData.deadline) {
      if (selectedItem) {
        setProjects(projects.map(p => p.id === selectedItem.id ? { ...formData, id: p.id } : p));
      } else {
        setProjects([...projects, { ...formData, id: Date.now(), progress: 0, status: 'In Progress' }]);
      }
    }
    setActiveModal(null);
    setFormData({});
    setSelectedItem(null);
  };

  const deleteCommunity = (id) => {
    setCommunities(communities.filter(c => c.id !== id));
    setActiveModal(null);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
    setActiveModal(null);
  };

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow p-6 flex items-center gap-4"
    >
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="text-white" size={24} />
      </div>
      <div>
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </motion.div>
  );

  const Modal = ({ type, onClose, onSave, title }) => (
    <AnimatePresence>
      {activeModal === type && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">{title}</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            {type === 'community' && (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Community Name"
                  value={formData.name || ''}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Department"
                  value={formData.department || ''}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Grade"
                  value={formData.grade || ''}
                  onChange={e => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject || ''}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <select
                  value={formData.status || 'Active'}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            )}
            {type === 'project' && (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={formData.title || ''}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="number"
                  placeholder="Members"
                  value={formData.members || ''}
                  onChange={e => setFormData({ ...formData, members: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="date"
                  value={formData.deadline || ''}
                  onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="number"
                  placeholder="Progress (%)"
                  min="0"
                  max="100"
                  value={formData.progress || ''}
                  onChange={e => setFormData({ ...formData, progress: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <select
                  value={formData.status || 'In Progress'}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>On Hold</option>
                </select>
              </div>
            )}
            <div className="flex gap-2 mt-6">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={onSave}
                className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium"
              >
                Save
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const ViewModal = ({ type, onClose }) => (
    <AnimatePresence>
      {activeModal === `view-${type}` && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">{type === 'community' ? 'Community Details' : 'Project Details'}</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            {type === 'community' && selectedItem && (
              <div className="space-y-3 text-gray-700">
                <p><strong>Name:</strong> {selectedItem.name}</p>
                <p><strong>Department:</strong> {selectedItem.department}</p>
                <p><strong>Grade:</strong> {selectedItem.grade}</p>
                <p><strong>Subject:</strong> {selectedItem.subject}</p>
                <p><strong>Status:</strong> <span className={`px-2 py-1 rounded text-sm font-medium ${selectedItem.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{selectedItem.status}</span></p>
              </div>
            )}
            {type === 'project' && selectedItem && (
              <div className="space-y-3 text-gray-700">
                <p><strong>Title:</strong> {selectedItem.title}</p>
                <p><strong>Members:</strong> {selectedItem.members}</p>
                <p><strong>Deadline:</strong> {selectedItem.deadline}</p>
                <p><strong>Progress:</strong> {selectedItem.progress}%</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${selectedItem.progress}%` }}></div>
                </div>
                <p><strong>Status:</strong> <span className={`px-2 py-1 rounded text-sm font-medium ${selectedItem.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{selectedItem.status}</span></p>
              </div>
            )}
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => {
                  onClose();
                  if (type === 'community') openCommunityModal(selectedItem);
                  else openProjectModal(selectedItem);
                }}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium flex items-center justify-center gap-2"
              >
                <Edit2 size={16} /> Edit
              </button>
              <button
                onClick={() => {
                  if (type === 'community') deleteCommunity(selectedItem.id);
                  else deleteProject(selectedItem.id);
                  onClose();
                }}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium flex items-center justify-center gap-2"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const handleNext = () => {
    setCurrentPage((currentPage + 1) % Math.ceil(engagementData.length / itemsPerPage));
  };

  const handlePrev = () => {
    setCurrentPage((currentPage - 1 + Math.ceil(engagementData.length / itemsPerPage)) % Math.ceil(engagementData.length / itemsPerPage));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Community Overview</h1>
        <p className="text-gray-600 mt-2">Track the health and activity of your communities</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Users} label="Active Communities" value={communities.filter(c => c.status === 'Active').length} color="bg-blue-500" />
        <StatCard icon={MessageSquare} label="Total Posts & Discussions" value="345" color="bg-green-500" />
        <StatCard icon={Clock} label="Ongoing Projects" value={projects.filter(p => p.status === 'In Progress').length} color="bg-purple-500" />
        <StatCard icon={TrendingUp} label="Engagement Rate" value="+15%" color="bg-orange-500" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Engagement Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow p-6 lg:col-span-2"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">Member Engagement</h3>
          <div className="mb-2">
            <p className="text-3xl font-bold text-green-600">+15%</p>
            <p className="text-sm text-gray-600">Last 30 Days +15%</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '8px' }}
                cursor={{ stroke: '#16a34a', strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="engagement"
                stroke="#16a34a"
                dot={{ fill: '#16a34a', r: 5 }}
                activeDot={{ r: 7 }}
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Community Status Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">Community Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {statusData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-700">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Engagement Carousel and Top Contributors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Engagement Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow p-6 lg:col-span-2"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">Engagement Over Time</h3>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-4xl font-bold text-green-600">{engagementData[currentPage]?.engagement || 40}%</p>
              <p className="text-gray-600 text-sm mt-2">{engagementData[currentPage]?.month || 'Jan'}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="p-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="p-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Top Contributors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">Top Contributors</h3>
          <div className="space-y-3">
            {contributorData.map((contributor, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center text-white font-bold">
                    {contributor.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{contributor.name}</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-green-600">{contributor.contributions}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Communities Section */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Communities</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openCommunityModal()}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 font-medium flex items-center gap-2 text-sm md:text-base"
          >
            <Plus size={20} /> Create New
          </motion.button>
        </div>
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Community Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 hidden sm:table-cell">Department</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 hidden md:table-cell">Grade</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 hidden lg:table-cell">Subject</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {communities.map((community, idx) => (
                <motion.tr
                  key={community.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">
                    <motion.button
                      whileHover={{ color: '#16a34a' }}
                      onClick={() => openViewModal(community, 'community')}
                      className="text-green-600 font-medium hover:underline flex items-center gap-1"
                    >
                      <Eye size={16} /> {community.name}
                    </motion.button>
                  </td>
                  <td className="px-4 py-3 text-gray-600 hidden sm:table-cell text-sm">{community.department}</td>
                  <td className="px-4 py-3 text-gray-600 hidden md:table-cell text-sm">{community.grade}</td>
                  <td className="px-4 py-3 text-gray-600 hidden lg:table-cell text-sm">{community.subject}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${community.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      {community.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => openViewModal(community, 'community')}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      View
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Projects Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Projects</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openProjectModal()}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 font-medium flex items-center gap-2 text-sm md:text-base"
          >
            <Plus size={20} /> New Project
          </motion.button>
        </div>
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 hidden sm:table-cell">Members</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 hidden md:table-cell">Deadline</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Progress</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, idx) => (
                <motion.tr
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">
                    <motion.button
                      whileHover={{ color: '#16a34a' }}
                      onClick={() => openViewModal(project, 'project')}
                      className="text-green-600 font-medium hover:underline flex items-center gap-1"
                    >
                      <Eye size={16} /> {project.title}
                    </motion.button>
                  </td>
                  <td className="px-4 py-3 text-gray-600 hidden sm:table-cell text-sm">{project.members}</td>
                  <td className="px-4 py-3 text-gray-600 hidden md:table-cell text-sm">{project.deadline}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 md:w-20 bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1 }}
                          className="bg-green-500 h-2 rounded-full"
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-600 w-8">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${project.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => openViewModal(project, 'project')}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      View
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <Modal type="community" onClose={() => setActiveModal(null)} onSave={closeCommunityModal} title={selectedItem?.id ? 'Edit Community' : 'Create New Community'} />
      <Modal type="project" onClose={() => setActiveModal(null)} onSave={closeProjectModal} title={selectedItem?.id ? 'Edit Project' : 'Create New Project'} />
      <ViewModal type="community" onClose={() => setActiveModal(null)} />
      <ViewModal type="project" onClose={() => setActiveModal(null)} />
    </div>
  );
}