
import React, { useState } from 'react';
import { Clock, BarChart, ChevronRight, Search, X, Check, Send, User, Mail, Phone } from 'lucide-react';
import { Course } from '../types';

const courses: Course[] = [
  {
    id: '1',
    title: 'মাইক্রোসফট অফিস অ্যাপ্লিকেশন',
    duration: '4 মাস',
    level: 'Beginner - Advanced',
    price: 'Tk 4000',
    image: 'https://image2url.com/r2/default/images/1768764666636-79f25b48-2df4-4f2e-b6fc-deaaf4645b4c.blob',
    syllabus: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Microsoft Outlook (Optional)']
  },
  {
    id: '2',
    title: 'গ্রাফিক ডিজাইন কোর্স',
    duration: '3 মাস',
    level: 'Intermediate',
    price: 'Tk 7000',
    image: 'https://image2url.com/r2/default/images/1768764460820-789cf9a7-2b6c-432b-94f3-1cd39b231edd.blob',
    syllabus: ['Graphic Design Fundamentals', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects (Optional)']
  },
  {
    id: '3',
    title: 'Data Science & Machine Learning',
    duration: '8 Months',
    level: 'Intermediate',
    price: 'Comming Soon!',
    image: 'https://picsum.photos/seed/data/600/400',
    syllabus: ['Python for Data', 'Statistical Analysis', 'TensorFlow/PyTorch', 'Big Data']
  },
  {
    id: '4',
    title: 'Cloud Computing (AWS/Azure)',
    duration: '3 Months',
    level: 'Beginner',
    price: 'Comming Soon!',
    image: 'https://picsum.photos/seed/cloud/600/400',
    syllabus: ['Cloud Infrastructure', 'Serverless Computing', 'DevOps Integration', 'Cloud Security']
  },
  {
    id: '5',
    title: 'Mobile App Dev (Flutter)',
    duration: '4 Months',
    level: 'Intermediate',
    price: 'Comming Soon!',
    image: 'https://picsum.photos/seed/mobile/600/400',
    syllabus: ['Dart Programming', 'UI/UX Design', 'API Integration', 'App Store Deployment']
  },
  {
    id: '6',
    title: 'UI/UX Design Masterclass',
    duration: '3 Months',
    level: 'Beginner',
    price: 'Comming Soon!',
    image: 'https://picsum.photos/seed/ui/600/400',
    syllabus: ['Figma Mastery', 'User Research', 'Prototyping', 'Design Systems']
  }
];

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
    setIsSuccess(false);
  };

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Automatically close after success
      setTimeout(() => setSelectedCourse(null), 3000);
    }, 1500);
  };


  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Professional Courses</h1>
            <p className="text-slate-600">Choose from our industry-leading career paths.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl w-full md:w-80 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden h-52">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm">
                  {course.level}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                <div className="flex gap-4 mb-6">
                  <div className="flex items-center gap-1.5 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500">
                    <BarChart className="w-4 h-4" />
                    {course.level}
                  </div>
                </div>
                <div className="mb-6">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Syllabus Highlights</p>
                   <ul className="grid grid-cols-1 gap-2">
                     {course.syllabus.map((item, i) => (
                       <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                         <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                         {item}
                       </li>
                     ))}
                   </ul>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <span className="text-2xl font-bold text-slate-900">{course.price}</span>
                  <button 
                    onClick={() => handleEnrollClick(course)}
                    className="flex items-center gap-1 text-indigo-600 font-bold hover:gap-2 transition-all group/btn"
                  >
                    Enroll Now <ChevronRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No courses found</h3>
            <p className="text-slate-500">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
      {/* Enrollment Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setSelectedCourse(null)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {isSuccess ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                  <Check className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Registration Sent!</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Thank you for enrolling in <span className="font-bold text-indigo-600">{selectedCourse.title}</span>. Our admission team will contact you within 24 hours to guide you through the next steps.
                </p>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <>
                <div className="relative h-32 bg-indigo-600 p-8 flex items-center justify-between text-white overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                  <div className="relative z-10">
                    <h2 className="text-2xl font-bold">Course Enrollment</h2>
                    <p className="text-indigo-100 text-sm">{selectedCourse.title}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedCourse(null)}
                    className="relative z-10 bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <form onSubmit={handleEnrollSubmit} className="p-10 space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                          type="text" 
                          required
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                          placeholder="Your legal name"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                          type="email" 
                          required
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                          type="tel" 
                          required
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                          placeholder="+880 1XXX-XXXXXX"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">Course Investment</p>
                      <p className="text-2xl font-bold text-slate-900">{selectedCourse.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</p>
                      <p className="text-sm font-bold text-slate-700">{selectedCourse.duration}</p>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-3 disabled:opacity-70 group"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Complete Registration
                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400">By enrolling, you agree to our Terms of Service and Privacy Policy.</p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
