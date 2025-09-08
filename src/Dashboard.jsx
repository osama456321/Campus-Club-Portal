
import { useState, useEffect } from "react";
import './index.css';
import './App.css';
import {
  Home,
  Calendar,
  Users,
  User,
  Info,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Globe,
  Moon,
  Sun,
  LogOut,
  Settings,
  Search,
  Bell,
  Bookmark,
  ChevronDown,
  MapPin,
  Clock,
  Award,
  Heart,
  Share2,
  MessageCircle,
  Filter,
  X,
  ChevronRight,
  ExternalLink,
  Star,
  Mail,
  Map,
  Eye,
  Tag,
  CreditCard,
  CheckCircle,
  ArrowLeft,
  Sparkles,
  CalendarDays,
  Trophy,
  Mic2,
  Palette,
  Code2,
  Gamepad2,
  Lock,
  UserPlus,
  Shield,
  Edit,
  Trash2,
  Plus,
  Menu,
  EyeOff,
  UserCheck,
  UserX,
  AlertCircle,
  Ban,
  CheckCircle2
} from "lucide-react";

// Authentication Components
function Login({ onLogin, onSwitchToSignup }) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (credentials.email && credentials.password) {
      onLogin({ 
        email: credentials.email, 
        name: credentials.email.split('@')[0],
        role: credentials.email.includes('admin') ? 'admin' : 
              credentials.email.includes('dsw') ? 'dsw' : 'student'
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 w-full max-w-md border border-white/20">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-3 rounded-full">
              <Lock className="text-white" size={32} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-white/80">Sign in to access your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="your.email@college.edu"
              value={credentials.email}
              onChange={(e) => setCredentials({...credentials, email: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter your password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-3.5 text-white/50 hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-white/10 rounded bg-white/5"
              />
              <label htmlFor="remember" className="ml-2 block text-sm text-white/80">
                Remember me
              </label>
            </div>
            <a href="#" className="text-sm text-blue-300 hover:text-blue-200">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3.5 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-white/80">
            Don't have an account?{" "}
            <button
              onClick={onSwitchToSignup}
              className="text-blue-300 hover:text-blue-200 font-medium"
            >
              Sign up
            </button>
          </p>
        </div>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-transparent text-white/80">Demo Credentials</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2">
            <div 
              className="text-white/80 text-sm p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10"
              onClick={() => setCredentials({ email: "admin@college.edu", password: "admin123" })}
            >
              <span className="font-medium">Admin:</span> admin@college.edu / admin123
            </div>
            <div 
              className="text-white/80 text-sm p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10"
              onClick={() => setCredentials({ email: "dsw@college.edu", password: "dsw123" })}
            >
              <span className="font-medium">DSW:</span> dsw@college.edu / dsw123
            </div>
            <div 
              className="text-white/80 text-sm p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10"
              onClick={() => setCredentials({ email: "student@college.edu", password: "student123" })}
            >
              <span className="font-medium">Student:</span> student@college.edu / student123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Signup({ onSignup, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    studentId: "",
    department: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    onSignup(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 w-full max-w-md border border-white/20">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-3 rounded-full">
              <UserPlus className="text-white" size={32} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
          <p className="text-white/80">Join our college community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="your.email@college.edu"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">Student ID</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your student ID"
              value={formData.studentId}
              onChange={(e) => setFormData({...formData, studentId: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">Department</label>
            <select
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
              required
            >
              <option value="">Select your department</option>
              <option value="cs">Computer Science</option>
              <option value="it">Information Technology</option>
              <option value="ece">Electronics & Communication</option>
              <option value="mech">Mechanical Engineering</option>
              <option value="civil">Civil Engineering</option>
              <option value="eee">Electrical Engineering</option>
            </select>
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Create a password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">Confirm Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              required
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="terms"
              className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-white/10 rounded bg-white/5"
              required
            />
            <label htmlFor="terms" className="ml-2 block text-sm text-white/80">
              I agree to the <a href="#" className="text-blue-300 hover:text-blue-200">terms and conditions</a>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3.5 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg mt-4"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-white/80">
            Already have an account?{" "}
            <button
              onClick={onSwitchToLogin}
              className="text-blue-300 hover:text-blue-200 font-medium"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Admin Management Component
function AdminManagement({ admins, onAddAdmin, onEditAdmin, onDeleteAdmin }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "admin",
    permissions: ["events", "clubs"]
  });

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      role: "admin",
      permissions: ["events", "clubs"]
    });
    setEditingAdmin(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingAdmin) {
      onEditAdmin(editingAdmin.id, formData);
    } else {
      onAddAdmin({
        ...formData,
        id: Date.now(),
        dateAdded: new Date().toLocaleDateString()
      });
    }
    setShowAddForm(false);
    resetForm();
  };

  const handleEdit = (admin) => {
    setEditingAdmin(admin);
    setFormData({
      name: admin.name,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions || ["events", "clubs"]
    });
    setShowAddForm(true);
  };

  const togglePermission = (permission) => {
    const updatedPermissions = formData.permissions.includes(permission)
      ? formData.permissions.filter(p => p !== permission)
      : [...formData.permissions, permission];
    
    setFormData({...formData, permissions: updatedPermissions});
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Administrators</h2>
        <button
          onClick={() => {
            resetForm();
            setShowAddForm(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} className="mr-2" />
          Add Admin
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-bold mb-4">
            {editingAdmin ? "Edit" : "Add New"} Administrator
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Role</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                required
              >
                <option value="admin">Administrator</option>
                <option value="moderator">Moderator</option>
                <option value="support">Support Staff</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Permissions</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {["events", "clubs", "students", "reports"].map((permission) => (
                  <label key={permission} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.permissions.includes(permission)}
                      onChange={() => togglePermission(permission)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700 capitalize">{permission}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {editingAdmin ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Admins List */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-3 text-left text-sm font-medium text-gray-700">Name</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Email</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Role</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Permissions</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Date Added</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.id} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="p-3">{admin.name}</td>
                <td className="p-3">{admin.email}</td>
                <td className="p-3">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full capitalize">
                    {admin.role}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-1">
                    {admin.permissions?.map((permission) => (
                      <span key={permission} className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full capitalize">
                        {permission}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-3">{admin.dateAdded}</td>
                <td className="p-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(admin)}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete ${admin.name}?`)) {
                          onDeleteAdmin(admin.id);
                        }
                      }}
                      className="p-1 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Student Management Component
function StudentManagement({ students, onBlockStudent, onUnblockStudent, onDeleteStudent }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "active" && !student.isBlocked) ||
                         (statusFilter === "blocked" && student.isBlocked);
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Students</h2>
        <div className="flex space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search students..."
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Students</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-3 text-left text-sm font-medium text-gray-700">Student ID</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Name</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Email</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Department</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Events Registered</th>
              <th className="p-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="p-3 font-medium">{student.studentId}</td>
                <td className="p-3">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                      <User size={14} className="text-blue-600" />
                    </div>
                    {student.name}
                  </div>
                </td>
                <td className="p-3">{student.email}</td>
                <td className="p-3">
                  <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full capitalize">
                    {student.department}
                  </span>
                </td>
                <td className="p-3">
                  {student.isBlocked ? (
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full flex items-center w-fit">
                      <Ban size={12} className="mr-1" /> Blocked
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full flex items-center w-fit">
                      <CheckCircle2 size={12} className="mr-1" /> Active
                    </span>
                  )}
                </td>
                <td className="p-3">{student.eventsRegistered || 0}</td>
                <td className="p-3">
                  <div className="flex space-x-2">
                    {student.isBlocked ? (
                      <button
                        onClick={() => onUnblockStudent(student.id)}
                        className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 flex items-center"
                      >
                        <UserCheck size={14} className="mr-1" /> Unblock
                      </button>
                    ) : (
                      <button
                        onClick={() => onBlockStudent(student.id)}
                        className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 flex items-center"
                      >
                        <UserX size={14} className="mr-1" /> Block
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete ${student.name}? This will remove all their data.`)) {
                          onDeleteStudent(student.id);
                        }
                      }}
                      className="p-1 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredStudents.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <UserX size={48} className="mx-auto mb-4 text-gray-300" />
          <p>No students found matching your criteria</p>
        </div>
      )}
    </div>
  );
}

// Admin Components
function AdminDashboard({ user, events, clubs, onAddEvent, onEditEvent, onDeleteEvent, onAddClub, onEditClub, onDeleteClub, onLogout }) {
  const [activeTab, setActiveTab] = useState("events");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    club: "",
    image: ""
  });

  // Sample admin data
  const [admins, setAdmins] = useState([
    { id: 1, name: "John Doe", email: "john.admin@college.edu", role: "admin", permissions: ["events", "clubs", "students", "reports"], dateAdded: "2023-09-15" },
    { id: 2, name: "Jane Smith", email: "jane.moderator@college.edu", role: "moderator", permissions: ["events", "clubs"], dateAdded: "2023-10-01" },
    { id: 3, name: "Robert Johnson", email: "robert.support@college.edu", role: "support", permissions: ["students", "reports"], dateAdded: "2023-10-10" }
  ]);

  // Sample student data
  const [students, setStudents] = useState([
    { id: 1, studentId: "STU001", name: "Alice Johnson", email: "alice@college.edu", department: "cs", isBlocked: false, eventsRegistered: 5 },
    { id: 2, studentId: "STU002", name: "Bob Smith", email: "bob@college.edu", department: "it", isBlocked: false, eventsRegistered: 3 },
    { id: 3, studentId: "STU003", name: "Charlie Brown", email: "charlie@college.edu", department: "ece", isBlocked: true, eventsRegistered: 8 },
    { id: 4, studentId: "STU004", name: "Diana Prince", email: "diana@college.edu", department: "mech", isBlocked: false, eventsRegistered: 2 },
    { id: 5, studentId: "STU005", name: "Edward Davis", email: "edward@college.edu", department: "civil", isBlocked: false, eventsRegistered: 4 }
  ]);

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      date: "",
      time: "",
      location: "",
      club: "",
      image: ""
    });
    setEditingItem(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === "events") {
      if (editingItem) {
        onEditEvent(editingItem.id, formData);
      } else {
        onAddEvent({
          ...formData,
          id: Date.now(),
          interested: 0,
          isSaved: false,
          status: "open",
          highlights: ["Networking", "Workshops", "Food"]
        });
      }
    } else {
      if (editingItem) {
        onEditClub(editingItem.id, formData);
      } else {
        onAddClub({
          ...formData,
          id: Date.now(),
          members: 0,
          events: 0,
          color: "from-blue-500 to-cyan-500"
        });
      }
    }
    setShowAddForm(false);
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || item.name,
      description: item.description,
      date: item.date || "",
      time: item.time || "",
      location: item.location || "",
      club: item.club || "",
      image: item.img || ""
    });
    setShowAddForm(true);
  };

  // Admin management functions
  const handleAddAdmin = (newAdmin) => {
    setAdmins([...admins, newAdmin]);
  };

  const handleEditAdmin = (id, updatedAdmin) => {
    setAdmins(admins.map(admin => 
      admin.id === id ? { ...admin, ...updatedAdmin } : admin
    ));
  };

  const handleDeleteAdmin = (id) => {
    setAdmins(admins.filter(admin => admin.id !== id));
  };

  // Student management functions
  const handleBlockStudent = (id) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, isBlocked: true } : student
    ));
  };

  const handleUnblockStudent = (id) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, isBlocked: false } : student
    ));
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Shield className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {user.name}</span>
            <button
              onClick={onLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="container mx-auto px-6 py-4">
        <div className="flex border-b border-gray-200 overflow-x-auto">
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "events" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("events")}
          >
            Manage Events
          </button>
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "clubs" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("clubs")}
          >
            Manage Clubs
          </button>
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "admins" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("admins")}
          >
            Manage Admins
          </button>
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "students" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("students")}
          >
            Manage Students
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-6">
        {activeTab === "admins" ? (
          <AdminManagement
            admins={admins}
            onAddAdmin={handleAddAdmin}
            onEditAdmin={handleEditAdmin}
            onDeleteAdmin={handleDeleteAdmin}
          />
        ) : activeTab === "students" ? (
          <StudentManagement
            students={students}
            onBlockStudent={handleBlockStudent}
            onUnblockStudent={handleUnblockStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {activeTab === "events" ? "Events" : "Clubs"}
              </h2>
              <button
                onClick={() => {
                  resetForm();
                  setShowAddForm(true);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
              >
                <Plus size={18} className="mr-2" />
                Add {activeTab === "events" ? "Event" : "Club"}
              </button>
            </div>

            {/* Add/Edit Form */}
            {showAddForm && (
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-xl font-bold mb-4">
                  {editingItem ? "Edit" : "Add New"} {activeTab.slice(0, -1)}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Title</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {activeTab === "events" ? "Club" : "Category"}
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.club}
                        onChange={(e) => setFormData({...formData, club: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      rows="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      required
                    ></textarea>
                  </div>

                  {activeTab === "events" && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Date</label>
                        <input
                          type="date"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Time</label>
                        <input
                          type="time"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={formData.time}
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Location</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          required
                        />
                        </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium mb-2">Image URL</label>
                    <input
                      type="url"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.image}
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                      required
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false);
                        resetForm();
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                      {editingItem ? "Update" : "Create"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* List */}
            <div className="grid grid-cols-1 gap-4">
              {(activeTab === "events" ? events : clubs).map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-md flex">
                  <div className="w-20 h-20 rounded-lg overflow-hidden mr-4">
                    <img src={item.img} alt={item.title || item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.title || item.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{item.club || item.desc}</p>
                    {activeTab === "events" && (
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="mr-3">{item.date}</span>
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete this ${activeTab.slice(0, -1)}?`)) {
                          activeTab === "events" ? onDeleteEvent(item.id) : onDeleteClub(item.id);
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// DSW Components
function DSWDashboard({ user, events, clubs, onAddEvent, onEditEvent, onDeleteEvent, onAddClub, onEditClub, onDeleteClub, onLogout }) {
  const [activeTab, setActiveTab] = useState("events");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    club: "",
    image: ""
  });

  // Sample admin data
  const [admins, setAdmins] = useState([
    { id: 1, name: "John Doe", email: "john.admin@college.edu", role: "admin", permissions: ["events", "clubs", "students", "reports"], dateAdded: "2023-09-15" },
    { id: 2, name: "Jane Smith", email: "jane.moderator@college.edu", role: "moderator", permissions: ["events", "clubs"], dateAdded: "2023-10-01" },
    { id: 3, name: "Robert Johnson", email: "robert.support@college.edu", role: "support", permissions: ["students", "reports"], dateAdded: "2023-10-10" }
  ]);

  // Sample student data
  const [students, setStudents] = useState([
    { id: 1, studentId: "STU001", name: "Alice Johnson", email: "alice@college.edu", department: "cs", isBlocked: false, eventsRegistered: 5 },
    { id: 2, studentId: "STU002", name: "Bob Smith", email: "bob@college.edu", department: "it", isBlocked: false, eventsRegistered: 3 },
    { id: 3, studentId: "STU003", name: "Charlie Brown", email: "charlie@college.edu", department: "ece", isBlocked: true, eventsRegistered: 8 },
    { id: 4, studentId: "STU004", name: "Diana Prince", email: "diana@college.edu", department: "mech", isBlocked: false, eventsRegistered: 2 },
    { id: 5, studentId: "STU005", name: "Edward Davis", email: "edward@college.edu", department: "civil", isBlocked: false, eventsRegistered: 4 }
  ]);

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      date: "",
      time: "",
      location: "",
      club: "",
      image: ""
    });
    setEditingItem(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === "events") {
      if (editingItem) {
        onEditEvent(editingItem.id, formData);
      } else {
        onAddEvent({
          ...formData,
          id: Date.now(),
          interested: 0,
          isSaved: false,
          status: "open",
          highlights: ["Networking", "Workshops", "Food"]
        });
      }
    } else {
      if (editingItem) {
        onEditClub(editingItem.id, formData);
      } else {
        onAddClub({
          ...formData,
          id: Date.now(),
          members: 0,
          events: 0,
          color: "from-blue-500 to-cyan-500"
        });
      }
    }
    setShowAddForm(false);
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || item.name,
      description: item.description,
      date: item.date || "",
      time: item.time || "",
      location: item.location || "",
      club: item.club || "",
      image: item.img || ""
    });
    setShowAddForm(true);
  };

  // Admin management functions
  const handleAddAdmin = (newAdmin) => {
    setAdmins([...admins, newAdmin]);
  };

  const handleEditAdmin = (id, updatedAdmin) => {
    setAdmins(admins.map(admin => 
      admin.id === id ? { ...admin, ...updatedAdmin } : admin
    ));
  };

  const handleDeleteAdmin = (id) => {
    setAdmins(admins.filter(admin => admin.id !== id));
  };

  // Student management functions
  const handleBlockStudent = (id) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, isBlocked: true } : student
    ));
  };

  const handleUnblockStudent = (id) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, isBlocked: false } : student
    ));
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg">
              <Shield className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold">DSW Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {user.name}</span>
            <button
              onClick={onLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-bold mb-4">DSW Control Panel</h2>
          <p className="text-gray-600 mb-6">
            As the Dean of Student Welfare, you have full control over the platform, including managing administrators.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">Events Management</h3>
              <p className="text-gray-600 text-sm mb-3">Create, edit, or delete events</p>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                {events.length} Events
              </span>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">Clubs Management</h3>
              <p className="text-gray-600 text-sm mb-3">Manage all college clubs</p>
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
                {clubs.length} Clubs
              </span>
            </div>

            <div className="bg-pink-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">Admin Management</h3>
              <p className="text-gray-600 text-sm mb-3">Add or remove administrators</p>
              <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-sm">
                {admins.length} Admins
              </span>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">Student Management</h3>
              <p className="text-gray-600 text-sm mb-3">Manage student accounts</p>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                {students.length} Students
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "events" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("events")}
          >
            Manage Events
          </button>
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "clubs" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("clubs")}
          >
            Manage Clubs
          </button>
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "admins" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("admins")}
          >
            Manage Admins
          </button>
          <button
            className={`py-3 px-6 font-medium whitespace-nowrap ${activeTab === "students" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("students")}
          >
            Manage Students
          </button>
        </div>

        {activeTab === "admins" ? (
          <AdminManagement
            admins={admins}
            onAddAdmin={handleAddAdmin}
            onEditAdmin={handleEditAdmin}
            onDeleteAdmin={handleDeleteAdmin}
          />
        ) : activeTab === "students" ? (
          <StudentManagement
            students={students}
            onBlockStudent={handleBlockStudent}
            onUnblockStudent={handleUnblockStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {activeTab === "events" ? "Events" : "Clubs"}
              </h2>
              <button
                onClick={() => {
                  resetForm();
                  setShowAddForm(true);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
              >
                <Plus size={18} className="mr-2" />
                Add {activeTab === "events" ? "Event" : "Club"}
              </button>
            </div>

            {/* Add/Edit Form */}
            {showAddForm && (
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-xl font-bold mb-4">
                  {editingItem ? "Edit" : "Add New"} {activeTab.slice(0, -1)}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Title</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {activeTab === "events" ? "Club" : "Category"}
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.club}
                        onChange={(e) => setFormData({...formData, club: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      rows="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      required
                    ></textarea>
                  </div>

                  {activeTab === "events" && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Date</label>
                        <input
                          type="date"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Time</label>
                        <input
                          type="time"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={formData.time}
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Location</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium mb-2">Image URL</label>
                    <input
                      type="url"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.image}
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                      required
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false);
                        resetForm();
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                      {editingItem ? "Update" : "Create"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* List */}
            <div className="grid grid-cols-1 gap-4">
              {(activeTab === "events" ? events : clubs).map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-md flex">
                  <div className="w-20 h-20 rounded-lg overflow-hidden mr-4">
                    <img src={item.img} alt={item.title || item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.title || item.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{item.club || item.desc}</p>
                    {activeTab === "events" && (
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="mr-3">{item.date}</span>
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete this ${activeTab.slice(0, -1)}?`)) {
                          activeTab === "events" ? onDeleteEvent(item.id) : onDeleteClub(item.id);
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Main App Component
export default function CollegeClubConnect() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [active, setActive] = useState("Home");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [savedEvents, setSavedEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [viewAllEvents, setViewAllEvents] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  

  const [events, setEvents] = useState([
    { 
      id: 1,
      title: "Tech Fest 2025", 
      img: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
      date: "Oct 15-17, 2025",
      time: "10:00 AM - 6:00 PM",
      location: "Main Auditorium",
      club: "Coding Club",
      interested: 243,
      isSaved: false,
      status: "open",
      description: "Join us for the biggest technology festival of the year! Experience cutting-edge tech demonstrations, participate in coding competitions, attend workshops on AI/ML, and network with industry professionals. Open to all students interested in technology and innovation.",
      highlights: ["Coding Competition with $5K prizes", "AI/ML Workshops", "Tech Startup Expo", "Industry Leader Talks", "VR/AR Experience Zone"]
    },
    { 
      id: 2,
      title: "Cultural Night", 
      img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "Nov 5, 2025",
      time: "6:00 PM - 11:00 PM",
      location: "College Ground",
      club: "Music Club",
      interested: 187,
      isSaved: false,
      status: "open",
      description: "An evening celebrating the diverse cultures of our college community. Enjoy performances including traditional dances, music, fashion show, and culinary delights from around the world.",
      highlights: ["Traditional Dance Performances", "International Food Stalls", "Fashion Show", "Live Music", "Cultural Art Exhibition"]
    },
    { 
      id: 3,
      title: "Sports Meet", 
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "Sep 20-22, 2025",
      time: "8:00 AM - 5:00 PM",
      location: "Sports Complex",
      club: "Sports Club",
      interested: 312,
      isSaved: false,
      status: "open",
      description: "Annual inter-department sports competition featuring athletics, team sports, and individual challenges. Show your spirit and compete for the championship trophy!",
      highlights: ["Basketball Tournament", "Athletics Competitions", "Tug of War", "Chess Championship", "Prize Distribution Ceremony"]
    },
    { 
      id: 4,
      title: "Art Exhibition", 
      img: "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "Oct 8-10, 2025",
      time: "11:00 AM - 7:00 PM",
      location: "Art Gallery",
      club: "Art Club",
      interested: 126,
      isSaved: false,
      status: "open",
      description: "Showcasing the incredible artistic talents of our students. The exhibition features paintings, sculptures, digital art, and installations from both beginners and advanced artists.",
      highlights: ["Live Painting Demonstrations", "Art Workshops", "Interactive Installations", "Student Art Sale", "Guest Artist Talks"]
    },
    { 
      id: 9,
      title: "Drama Festival", 
      img: "https://images.unsplash.com/photo-1549144511-c559b9c28e7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2067&q=80",
      date: "Nov 20-22, 2025",
      time: "4:00 PM - 8:00 PM",
      location: "College Auditorium",
      club: "Drama Club",
      interested: 198,
      isSaved: false,
      status: "open",
      description: "Three days of theatrical excellence featuring plays directed and performed by students. From classic dramas to contemporary works, experience the power of storytelling on stage.",
      highlights: ["5 Different Plays", "Guest Director Workshop", "Behind-the-Scenes Tours", "Acting Masterclass", "Awards Night"]
    },
    { 
      id: 10,
      title: "Hackathon 2025", 
      img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "Dec 12-13, 2025",
      time: "9:00 AM - 9:00 PM",
      location: "Tech Innovation Center",
      club: "Coding Club",
      interested: 325,
      isSaved: false,
      status: "open",
      description: "36-hour coding marathon where developers, designers, and innovators come together to build solutions for real-world problems. Food, drinks, and mentorship provided!",
      highlights: ["$10,000 in Prizes", "Industry Mentors", "API Prizes & Swag", "Career Fair", "Networking with Tech Companies"]
    },
    { 
      id: 11,
      title: "Robotics Workshop", 
      img: "https://images.unsplash.com/photo-1581094288338-231b058b38b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      date: "Oct 25, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Engineering Block Room 302",
      club: "Robotics Club",
      interested: 142,
      isSaved: false,
      status: "open",
      description: "Hands-on workshop on building and programming simple robots. No prior experience required! All materials provided. Learn about sensors, actuators, and basic robotics programming.",
      highlights: ["Hands-on Building Session", "Programming Basics", "Robot Challenges", "Take Home Your Creation", "Expert Guidance"]
    },
    { 
      id: 12,
      title: "Music Concert", 
      img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "Nov 12, 2025",
      time: "6:00 PM - 10:00 PM",
      location: "Open Amphitheater",
      club: "Music Club",
      interested: 276,
      isSaved: false,
      status: "open",
      description: "An evening of live music featuring our talented student bands, solo artists, and special guest performances. From rock to classical, there's something for every music lover.",
      highlights: ["10+ Performing Acts", "Special Guest Artist", "Food Trucks", "Open Mic Session", "Fireworks Finale"]
    }
  ]);

  const [clubs, setClubs] = useState([
    { 
      id: 1,
      name: "Coding Club", 
      desc: "Sharpen your coding skills and build amazing projects.",
      members: 120,
      events: 15,
      color: "from-blue-500 to-cyan-500",
      icon: <Code2 size={24} />,
      logo: "https://cdn-icons-png.flaticon.com/512/1006/1006363.png"
    },
    { 
      id: 2,
      name: "Drama Club", 
      desc: "Unleash your acting skills and participate in theatre plays.",
      members: 85,
      events: 8,
      color: "from-purple-500 to-pink-500",
      icon: <Mic2 size={24} />,
      logo: "https://cdn-icons-png.flaticon.com/512/863/863686.png"
    },
    { 
      id: 3,
      name: "Music Club", 
      desc: "Sing, play instruments and be part of concerts.",
      members: 150,
      events: 12,
      color: "from-red-500 to-orange-500",
      icon: <Mic2 size={24} />,
      logo: "https://cdn-icons-png.flaticon.com/512/3659/3659782.png"
    },
    { 
      id: 4,
      name: "Sports Club", 
      desc: "Play cricket, football, badminton and more.",
      members: 200,
      events: 20,
      color: "from-green-500 to-emerald-500",
      icon: <Trophy size={24} />,
      logo: "https://cdn-icons-png.flaticon.com/512/857/857418.png"
    },
    { 
      id: 5,
      name: "Art Club", 
      desc: "Express your creativity through various art forms.",
      members: 95,
      events: 10,
      color: "from-yellow-500 to-amber-500",
      icon: <Palette size={24} />,
      logo: "https://cdn-icons-png.flaticon.com/512/1006/1006363.png"
    },
    { 
      id: 6,
      name: "Gaming Club", 
      desc: "Compete in esports and enjoy gaming tournaments.",
      members: 110,
      events: 8,
      color: "from-indigo-500 to-blue-500",
      icon: <Gamepad2 size={24} />,
      logo: "https://cdn-icons-png.flaticon.com/512/863/863686.png"
    },
  ]);

  const appliedEvents = [
    { 
      id: 5,
      title: "Hackathon 2025", 
      img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "Dec 12-13, 2025",
      time: "9:00 AM - 9:00 PM",
      location: "Tech Innovation Center",
      club: "Coding Club",
      status: "approved",
      applicationDate: "Sep 10, 2025"
    },
    { 
      id: 6,
      title: "Drama Festival", 
      img: "https://images.unsplash.com/photo-1549144511-c559b9c28e7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2067&q=80",
      date: "Nov 20-22, 2025",
      time: "4:00 PM - 8:00 PM",
      location: "College Auditorium",
      club: "Drama Club",
      status: "pending",
      applicationDate: "Sep 5, 2025"
    }
  ];

  const upcomingEvents = [
    { 
      id: 7,
      title: "Robotics Workshop", 
      img: "https://images.unsplash.com/photo-1581094288338-231b058b38b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      date: "Oct 25, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Engineering Block Room 302",
      club: "Robotics Club",
      daysLeft: 18
    },
    { 
      id: 8,
      title: "Music Concert", 
      img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwa90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "Nov 12, 2025",
      time: "6:00 PM - 10:00 PM",
      location: "Open Amphitheater",
      club: "Music Club",
      daysLeft: 36
    }
  ];

  const navItems = [
    { name: "Home", icon: <Home size={20} /> },
    { name: "Applied Events", icon: <Calendar size={20} /> },
    { name: "Upcoming Events", icon: <Clock size={20} /> },
    { name: "Clubs", icon: <Users size={20} /> },
    { name: "About Us", icon: <Info size={20} /> },
    { name: "Contact", icon: <Phone size={20} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleSignup = (userData) => {
    setUser({ 
      email: userData.email, 
      name: userData.name,
      role: "student",
      studentId: userData.studentId,
      department: userData.department
    });
  };

  const handleLogout = () => {
    setUser(null);
    setActive("Home");
  };

  const toggleSaveEvent = (id) => {
    const updatedEvents = events.map(event => 
      event.id === id ? { ...event, isSaved: !event.isSaved } : event
    );
    setEvents(updatedEvents);
    
    if (savedEvents.includes(id)) {
      setSavedEvents(savedEvents.filter(eventId => eventId !== id));
    } else {
      setSavedEvents([...savedEvents, id]);
    }
  };

  const handleAddEvent = (newEvent) => {
    setEvents([...events, newEvent]);
  };

  const handleEditEvent = (id, updatedEvent) => {
    setEvents(events.map(event => 
      event.id === id ? { ...event, ...updatedEvent } : event
    ));
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  const handleAddClub = (newClub) => {
    setClubs([...clubs, newClub]);
  };

  const handleEditClub = (id, updatedClub) => {
    setClubs(clubs.map(club => 
      club.id === id ? { ...club, ...updatedClub } : club
    ));
  };

  const handleDeleteClub = (id) => {
    setClubs(clubs.filter(club => club.id !== id));
  };

  const handleViewDetails = (event) => {
    setSelectedEvent(event);
  };

  const handleRegister = (event) => {
    setSelectedEvent(event);
    setShowRegistrationForm(true);
  };

  const handleSubmitRegistration = (e) => {
    e.preventDefault();
    alert("Registration submitted successfully!");
    setShowRegistrationForm(false);
    setSelectedEvent(null);
  };

  // Filter events based on search query
  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.club.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayEvents = viewAllEvents ? filteredEvents : filteredEvents.slice(0, 4);

  // Show authentication screens if not logged in
  if (!user) {
    return isLogin ? (
      <Login onLogin={handleLogin} onSwitchToSignup={() => setIsLogin(false)} />
    ) : (
      <Signup onSignup={handleSignup} onSwitchToLogin={() => setIsLogin(true)} />
    );
  }

  // Show admin dashboard for admin users
  if (user.role === "admin") {
    return (
      <AdminDashboard
        user={user}
        events={events}
        clubs={clubs}
        onAddEvent={handleAddEvent}
        onEditEvent={handleEditEvent}
        onDeleteEvent={handleDeleteEvent}
        onAddClub={handleAddClub}
        onEditClub={handleEditClub}
        onDeleteClub={handleDeleteClub}
        onLogout={handleLogout}
      />
    );
  }

  // Show DSW dashboard for DSW users
  if (user.role === "dsw") {
    return (
      <DSWDashboard
        user={user}
        events={events}
        clubs={clubs}
        onAddEvent={handleAddEvent}
        onEditEvent={handleEditEvent}
        onDeleteEvent={handleDeleteEvent}
        onAddClub={handleAddClub}
        onEditClub={handleEditClub}
        onDeleteClub={handleDeleteClub}
        onLogout={handleLogout}
      />
    );
  }

  // For regular students, show the main dashboard
  return (
    <div className={`${darkMode ? "bg-gray-900 text-gray-100" : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900"} min-h-screen flex flex-col transition-colors duration-300`}>
      {/* Navbar */}
      <nav className={`${darkMode ? "bg-gray-800/95" : "bg-white/95"} backdrop-blur-md shadow-lg sticky top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-3"}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Users className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">College Club Connect</h1>
          </div>
          
          <ul className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <li
                key={item.name}
                className={`flex items-center space-x-2 cursor-pointer py-2 px-4 rounded-xl transition-all ${active === item.name 
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg" 
                  : "hover:bg-gray-100 dark:hover:bg-gray-700/50 text-gray-600 dark:text-gray-300"}`}
                onClick={() => {
                  setActive(item.name);
                  setSelectedEvent(null);
                  setShowRegistrationForm(false);
                  setViewAllEvents(false);
                }}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </li>
            ))}
          </ul>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search events, clubs..." 
                className="pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <button
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 relative"
            >
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all shadow-md"
              >
                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <User size={16} />
                </div>
                <span>{user.name}</span>
                <ChevronDown size={16} />
              </button>
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-xl rounded-lg py-2 border border-gray-200 dark:border-gray-700 z-50">
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2 transition-colors"><User size={16}/> <span>My Profile</span></a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2 transition-colors"><Bookmark size={16}/> <span>Saved Events</span></a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2 transition-colors"><Settings size={16}/> <span>Settings</span></a>
                  <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2 transition-colors text-red-500" onClick={handleLogout}><LogOut size={16}/> <span>Logout</span></a>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Search */}
      <div className="md:hidden container mx-auto px-6 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search events, clubs..." 
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Event Detail View */}
      {selectedEvent && !showRegistrationForm && (
        <div className="container mx-auto px-6 py-8">
          <button 
            onClick={() => setSelectedEvent(null)}
            className="flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Events
          </button>
          
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-xl overflow-hidden`}>
            <div className="relative h-80">
              <img 
                src={selectedEvent.img} 
                alt={selectedEvent.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h1 className="text-3xl font-bold mb-2">{selectedEvent.title}</h1>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="flex items-center">
                    <MapPin size={18} className="mr-1" />
                    {selectedEvent.location}
                  </span>
                  <span className="flex items-center">
                    <Calendar size={18} className="mr-1" />
                    {selectedEvent.date}
                  </span>
                  <span className="flex items-center">
                    <Clock size={18} className="mr-1" />
                    {selectedEvent.time}
                  </span>
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                    {selectedEvent.club}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => toggleSaveEvent(selectedEvent.id)}
                className={`absolute top-6 right-6 p-3 rounded-full ${selectedEvent.isSaved ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-800'} shadow-md hover:scale-110 transition-all`}
              >
                <Heart size={20} fill={selectedEvent.isSaved ? "currentColor" : "none"} />
              </button>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold mb-4">About This Event</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">{selectedEvent.description}</p>
                  
                  <h3 className="text-xl font-bold mb-4">Event Highlights</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                    {selectedEvent.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle size={18} className="text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-300">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="lg:col-span-1">
                  <div className={`${darkMode ? "bg-gray-700" : "bg-blue-50"} rounded-xl p-6 mb-6`}>
                    <h3 className="text-xl font-bold mb-4">Event Details</h3>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <Calendar className="text-blue-600 dark:text-blue-400 mr-3" size={20} />
                        <div>
                          <p className="font-medium">Date & Time</p>
                          <p className="text-gray-600 dark:text-gray-300">{selectedEvent.date} • {selectedEvent.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="text-blue-600 dark:text-blue-400 mr-3" size={20} />
                        <div>
                          <p className="font-medium">Location</p>
                          <p className="text-gray-600 dark:text-gray-300">{selectedEvent.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Users className="text-blue-600 dark:text-blue-400 mr-3" size={20} />
                        <div>
                          <p className="font-medium">Organizer</p>
                          <p className="text-gray-600 dark:text-gray-300">{selectedEvent.club}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Eye className="text-blue-600 dark:text-blue-400 mr-3" size={20} />
                        <div>
                          <p className="font-medium">Interested</p>
                          <p className="text-gray-600 dark:text-gray-300">{selectedEvent.interested} people are attending</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleRegister(selectedEvent)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3.5 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
                  >
                    Register Now
                  </button>
                  
                  <button className="w-full mt-4 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                    <Share2 size={18} className="mr-2" />
                    Share Event
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Registration Form */}
      {showRegistrationForm && (
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          <button 
            onClick={() => setShowRegistrationForm(false)}
            className="flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Event
          </button>
          
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-xl p-8`}>
            <h1 className="text-3xl font-bold mb-2">Register for {selectedEvent.title}</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-8">Please fill out the form below to complete your registration</p>
            
            <form onSubmit={handleSubmitRegistration} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Your first name" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Your last name" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input 
                  type="email" 
                  required 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="your.email@example.com" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Mobile Number</label>
                <input 
                  type="tel" 
                  required 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="+1 (555) 123-4567" 
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Branch/Department</label>
                  <select 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select your branch</option>
                    <option value="cs">Computer Science</option>
                    <option value="it">Information Technology</option>
                    <option value="ece">Electronics & Communication</option>
                    <option value="mech">Mechanical Engineering</option>
                    <option value="civil">Civil Engineering</option>
                    <option value="eee">Electrical Engineering</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Academic Year</label>
                  <select 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select your year</option>
                    <option value="1">First Year</option>
                    <option value="2">Second Year</option>
                    <option value="3">Third Year</option>
                    <option value="4">Fourth Year</option>
                    <option value="5">Fifth Year</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Why are you interested in this event?</label>
                <textarea 
                  rows="3" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="Share your motivation for attending this event..."
                ></textarea>
              </div>
              
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  required 
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" 
                  id="terms" 
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-600 dark:text-gray-300">
                  I agree to the terms and conditions and privacy policy
                </label>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3.5 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-md"
              >
                Submit Registration
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-40">
        <div className="grid grid-cols-4 gap-2 p-2">
          {navItems.slice(0, 4).map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActive(item.name);
                setSelectedEvent(null);
                setShowRegistrationForm(false);
                setViewAllEvents(false);
              }}
              className={`flex flex-col items-center p-2 rounded-lg transition-all ${active === item.name 
                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md" 
                : "text-gray-600 dark:text-gray-300"}`}
            >
              {item.icon}
              <span className="text-xs mt-1">{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content based on nav selection */}
      {active === "Home" && !selectedEvent && !showRegistrationForm && (
        <div>
          {/* Hero Section */}
          <header className="relative text-white text-center py-24 md:py-32 shadow-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/80 to-indigo-900/80 z-0"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay z-0"></div>
            <div className="container mx-auto px-6 relative z-10">
              <div className="flex justify-center mb-6">
                <div className="bg-white/10 backdrop-blur-md p-3 rounded-full">
                  <Sparkles className="text-yellow-300" size={28} />
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Welcome to College Club Connect</h2>
              <p className="text-xl max-w-2xl mx-auto mb-10">Discover and connect with amazing clubs, events, and opportunities in your college!</p>
              <button 
                onClick={() => setViewAllEvents(true)}
                className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1 text-lg"
              >
                Explore Events
              </button>
            </div>
          </header>

          {/* Featured Events Section */}
          <section className="container mx-auto px-6 py-12">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold">Featured Events</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Discover the most exciting events happening on campus</p>
              </div>
              <button 
                onClick={() => setViewAllEvents(!viewAllEvents)}
                className="flex items-center text-blue-600 dark:text-blue-400 hover:underline"
              >
                {viewAllEvents ? "View Less" : "View All Events"}
                <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayEvents.map((event) => (
                <div key={event.id} className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105 group`}>
                  <div className="relative h-48 overflow-hidden">
                    <img src={event.img} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <button 
                        onClick={() => toggleSaveEvent(event.id)}
                        className={`p-2 rounded-full ${event.isSaved ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-800'} shadow-md hover:scale-110 transition-all`}
                      >
                        <Heart size={18} fill={event.isSaved ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                      <h3 className="font-bold text-lg">{event.title}</h3>
                      <p className="text-sm flex items-center">
                        <MapPin size={14} className="mr-1" />
                        {event.location}
                      </p>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                        <CalendarDays size={14} className="mr-1" />
                        {event.date}
                      </span>
                      <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
                        {event.club}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{event.description}</p>
                    <div className="flex justify-between items-center">
                      <button 
                        onClick={() => handleViewDetails(event)}
                        className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
                      >
                        View Details
                      </button>
                      <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                        <Eye size={14} className="mr-1" />
                        {event.interested}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Events Section */}
          <section className="container mx-auto px-6 py-12 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl my-8">
            <h2 className="text-3xl font-bold mb-10 text-center">Your Upcoming Events</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.map((event) => (
                <div key={event.id} className={`${darkMode ? "bg-gray-700" : "bg-white"} rounded-2xl shadow-lg overflow-hidden flex`}>
                  <div className="w-1/3">
                    <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="w-2/3 p-5">
                    <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                      <Calendar size={14} className="mr-1" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <MapPin size={14} className="mr-1" />
                      {event.location}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
                        {event.daysLeft} days left
                      </span>
                      <button className="text-blue-600 dark:text-blue-400 hover:underline text-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Clubs Section */}
          <section className="container mx-auto px-6 py-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Explore Clubs</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Join any of our vibrant clubs to pursue your interests, develop skills, and connect with like-minded students</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clubs.map((club, index) => (
                <div key={index} className={`bg-gradient-to-br ${club.color} rounded-2xl shadow-lg overflow-hidden text-white transform transition-all hover:scale-105`}>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        {club.icon}
                      </div>
                      <span className="text-sm bg-white/20 px-2 py-1 rounded-full">{club.members} members</span>
                    </div>
                    <h3 className="font-bold text-xl mb-2">{club.name}</h3>
                    <p className="text-sm mb-4 opacity-90">{club.desc}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">{club.events} events</span>
                      <button className="text-sm bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors">
                        Join
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Applied Events Section */}
      {active === "Applied Events" && !selectedEvent && !showRegistrationForm && (
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-2">Your Applied Events</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Track the status of your event applications</p>
          
          <div className="grid grid-cols-1 gap-6">
            {appliedEvents.map((event) => (
              <div key={event.id} className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-lg overflow-hidden flex`}>
                <div className="w-1/4">
                  <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
                </div>
                <div className="w-3/4 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-xl">{event.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm ${event.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
                      {event.status === 'approved' ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600 dark:text-gray-300">
                      <Calendar size={16} className="mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-300">
                      <Clock size={16} className="mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-300">
                      <MapPin size={16} className="mr-2" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-300">
                      <Users size={16} className="mr-2" />
                      {event.club}
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Applied on: {event.applicationDate}
                    </span>
                    <button className="text-blue-600 dark:text-blue-400 hover:underline">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Events Section */}
      {active === "Upcoming Events" && !selectedEvent && !showRegistrationForm && (
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-2">Upcoming Events</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Events you've registered for</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-lg overflow-hidden`}>
                <div className="relative h-48">
                  <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                      {event.daysLeft} days left
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-2">{event.title}</h3>
                  <div className="flex items-center text-gray-600 dark:text-gray-300 mb-2">
                    <Calendar size={16} className="mr-2" />
                    {event.date} • {event.time}
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300 mb-4">
                    <MapPin size={16} className="mr-2" />
                    {event.location}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
                      {event.club}
                    </span>
                    <button className="text-blue-600 dark:text-blue-400 hover:underline">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clubs Section */}
      {active === "Clubs" && !selectedEvent && !showRegistrationForm && (
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-2">College Clubs</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Discover and join clubs that match your interests</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club, index) => (
              <div key={index} className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105`}>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`bg-gradient-to-r ${club.color} p-3 rounded-xl text-white`}>
                      {club.icon}
                    </div>
                    <span className="text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded-full">{club.members} members</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">{club.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{club.desc}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{club.events} events</span>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm hover:from-blue-700 hover:to-purple-700 transition-all">
                      Join Club
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* About Us Section */}
      {active === "About Us" && !selectedEvent && !showRegistrationForm && (
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8 text-center">About College Club Connect</h1>
          
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-lg p-8 mb-8`}>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              College Club Connect is a platform designed to bridge the gap between students and college clubs/events. 
              We aim to create a vibrant campus community by making it easier for students to discover, participate in, 
              and manage their involvement in college activities.
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Our mission is to enhance student engagement, foster talent, and build a connected campus community 
              where every student can find their niche and pursue their passions.
            </p>
            
            <h2 className="text-2xl font-bold mb-4">Our Features</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <li className="flex items-start">
                <CheckCircle size={20} className="text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-300">Discover all campus events in one place</span>
              </li>
              <li className="flex items-start">
                <CheckCircle size={20} className="text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-300">Easy event registration and management</span>
              </li>
              <li className="flex items-start">
                <CheckCircle size={20} className="text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-300">Connect with college clubs and organizations</span>
              </li>
              <li className="flex items-start">
                <CheckCircle size={20} className="text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-300">Personalized event recommendations</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Contact Section */}
      {active === "Contact" && !selectedEvent && !showRegistrationForm && (
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8 text-center">Contact Us</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-lg p-6`}>
              <h2 className="text-xl font-bold mb-4">Get In Touch</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Have questions or feedback? We'd love to hear from us. Reach out to us through any of the following channels.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail size={20} className="text-blue-600 dark:text-blue-400 mr-3" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-600 dark:text-gray-300">contact@collegeclubconnect.edu</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Phone size={20} className="text-blue-600 dark:text-blue-400 mr-3" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-600 dark:text-gray-300">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Map size={20} className="text-blue-600 dark:text-blue-400 mr-3" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-gray-600 dark:text-gray-300">123 College Avenue, Campus Town, CT 06510</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="font-bold mb-3">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                    <Facebook size={18} className="text-blue-600 dark:text-blue-400" />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900 transition-colors">
                    <Instagram size={18} className="text-pink-600 dark:text-pink-400" />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                    <Linkedin size={18} className="text-blue-600 dark:text-blue-400" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-lg p-6`}>
              <h2 className="text-xl font-bold mb-4">Send us a Message</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Enter your name" 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="your.email@example.com" 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    rows="4" 
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Type your message here..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}