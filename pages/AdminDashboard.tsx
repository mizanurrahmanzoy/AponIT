
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Users, 
  Plus, 
  LogOut, 
  Trash2, 
  Edit, 
  Search, 
  X, 
  CheckCircle, 
  XCircle,
  FileText,
  ShieldCheck,
  Download,
  ExternalLink,
  Filter,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { getStudents, saveStudent, deleteStudent, generateCertificateId } from '../store';
import { Student } from '../types';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('apon_admin_token');
    if (!token) navigate('/admin/login');
    setStudents(getStudents());
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('apon_admin_token');
    navigate('/admin/login');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    
    const newStudent: Student = {
      id: editingStudent?.id || Date.now().toString(),
      name,
      course: formData.get('course') as string,
      duration: formData.get('duration') as string,
      grade: formData.get('grade') as string,
      issueDate: formData.get('issueDate') as string,
      status: formData.get('status') as 'Active' | 'Revoked',
      photo: photoPreview || editingStudent?.photo || `https://picsum.photos/seed/${name}/200/200`,
      certificateId: editingStudent?.certificateId || generateCertificateId()
    };

    saveStudent(newStudent);
    setStudents(getStudents());
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingStudent(null);
    setPhotoPreview(null);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setPhotoPreview(student.photo);
    setIsModalOpen(true);
  };

  const handleToggleStatus = (student: Student) => {
    const updated = { ...student, status: student.status === 'Active' ? 'Revoked' as const : 'Active' as const };
    saveStudent(updated);
    setStudents(getStudents());
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Permanently delete this record? This cannot be undone.')) {
      deleteStudent(id);
      setStudents(getStudents());
    }
  };

  const exportCSV = () => {
    const headers = ['Name', 'Course', 'ID', 'Issue Date', 'Status', 'Grade'];
    const rows = students.map(s => [s.name, s.course, s.certificateId, s.issueDate, s.status, s.grade]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `apon_it_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.certificateId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-72 bg-slate-900 text-white flex flex-col p-6 sticky top-0 h-screen no-print">
        <Link to="/" className="flex items-center gap-2 mb-10 px-2">
          <ShieldCheck className="text-indigo-400 w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">Apon IT<span className="text-indigo-400">Portal</span></span>
        </Link>
        <nav className="flex-grow space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-600 rounded-xl font-bold">
            <Users className="w-5 h-5" />
            Certificates
          </button>
        </nav>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors mt-auto"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      <main className="flex-grow p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Certificate Console</h1>
            <p className="text-slate-500">Secure authority control for Apon IT training center.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={exportCSV}
              className="bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all"
            >
              <Download className="w-5 h-5" />
              Export Report
            </button>
            <button 
              onClick={() => { setEditingStudent(null); setIsModalOpen(true); }}
              className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20"
            >
              <Plus className="w-5 h-5" />
              New Certificate
            </button>
          </div>
        </header>

        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm mb-8 flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by student or ID..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <div className="bg-slate-50 px-4 py-2 rounded-xl text-slate-500 text-sm font-medium border border-slate-100 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              All Cohorts
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-8 py-5 text-sm font-bold text-slate-400 uppercase tracking-widest">Student</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-400 uppercase tracking-widest">Course & Grade</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-400 uppercase tracking-widest">Cert ID</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <img src={student.photo} className="w-12 h-12 rounded-xl object-cover ring-2 ring-white shadow-sm" alt={student.name} />
                      <div>
                        <div className="font-bold text-slate-900">{student.name}</div>
                        <div className="text-xs text-slate-400 font-medium">Issued: {student.issueDate}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="font-semibold text-slate-800">{student.course}</div>
                    <div className="text-xs font-bold text-indigo-500">Result: {student.grade}</div>
                  </td>
                  <td className="px-8 py-6">
                    <code className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-mono font-bold border border-slate-200">
                      {student.certificateId}
                    </code>
                  </td>
                  <td className="px-8 py-6">
                    <button 
                      onClick={() => handleToggleStatus(student)}
                      title="Click to toggle status"
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        student.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      {student.status === 'Active' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {student.status}
                    </button>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        to={`/verify/${student.certificateId}`}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                        target="_blank"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </Link>
                      <button 
                        onClick={() => handleEdit(student)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(student.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-slate-400 italic">
                    <div className="flex flex-col items-center">
                       <Filter className="w-12 h-12 text-slate-200 mb-4" />
                       No records found matching your search.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="relative bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex h-full max-h-[90vh]">
              <div className="flex-grow p-10 overflow-y-auto">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                      {editingStudent ? 'Revise Credential' : 'Issue New Certificate'}
                    </h2>
                    <p className="text-slate-500 text-sm">Validate student performance before issuing.</p>
                  </div>
                  <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <form onSubmit={handleSave} className="grid grid-cols-2 gap-6">
                  {/* Photo Upload Section */}
                  <div className="col-span-2 flex items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                      {photoPreview ? (
                        <img src={photoPreview} className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-md" alt="Preview" />
                      ) : (
                        <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center border-2 border-slate-200 text-slate-300">
                          <ImageIcon className="w-10 h-10" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Upload className="text-white w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 mb-1">Student Profile Photo</h4>
                      <p className="text-xs text-slate-500 mb-3">Upload a professional headshot for the certificate.</p>
                      <button 
                        type="button" 
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-700"
                      >
                        Choose Image
                      </button>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handlePhotoUpload} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Legal Name</label>
                    <input name="name" defaultValue={editingStudent?.name} required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Legal name for certificate" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Major Path</label>
                    <select name="course" defaultValue={editingStudent?.course} className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                      <option>Microsoft Office Application</option>
                      <option>Graphic Design</option>
                      <option>Data Science & ML</option>
                      <option>Cloud Computing (AWS/Azure)</option>
                      <option>Mobile App Dev (Flutter)</option>
                      <option>UI/UX Design Masterclass</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Program Duration</label>
                    <input name="duration" defaultValue={editingStudent?.duration || '6 Months'} required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Final Performance Index</label>
                    <input name="grade" defaultValue={editingStudent?.grade || 'A+'} required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="GPA or Grade" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Official Issue Date</label>
                    <input type="date" name="issueDate" defaultValue={editingStudent?.issueDate || new Date().toISOString().split('T')[0]} required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Status</label>
                    <div className="flex gap-4">
                      {['Active', 'Revoked'].map(s => (
                        <label key={s} className="flex-grow flex items-center justify-center gap-2 p-4 border-2 border-slate-100 rounded-xl cursor-pointer hover:bg-slate-50 has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50 transition-all">
                          <input type="radio" name="status" value={s} defaultChecked={editingStudent?.status === s || (s === 'Active' && !editingStudent)} className="hidden" />
                          <span className="font-bold text-slate-700">{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-2 pt-6 flex gap-4">
                    <button type="submit" className="flex-grow bg-indigo-600 text-white py-5 rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-600/20">
                      {editingStudent ? 'Update Credential' : 'Issue Certificate'}
                    </button>
                  </div>
                </form>
              </div>

              <div className="hidden lg:block w-96 bg-slate-50 border-l border-slate-100 p-10">
                <div className="sticky top-0">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Verification Preview</h3>
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex flex-col items-center">
                    {editingStudent ? (
                      <>
                        <QRCodeSVG 
                          value={`${window.location.origin}/#/verify/${editingStudent.certificateId}`} 
                          size={180}
                        />
                        <div className="mt-6 text-center">
                          <div className="text-xs font-mono font-bold text-indigo-600 mb-1">{editingStudent.certificateId}</div>
                          <div className="text-xs text-slate-400 font-medium">Digital Hash Verified</div>
                        </div>
                      </>
                    ) : (
                      <div className="h-44 w-44 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-300">
                        <FileText className="w-12 h-12 opacity-30" />
                      </div>
                    )}
                  </div>
                  <div className="mt-8 space-y-4">
                    <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center gap-3">
                       <CheckCircle className="text-indigo-600 w-5 h-5" />
                       <span className="text-sm font-bold text-indigo-700">Cloud Storage Enabled</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">This QR code is the primary key for public verification. It remains static even if student records are updated.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
