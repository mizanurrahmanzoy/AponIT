
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Star, Users, Briefcase, GraduationCap } from 'lucide-react';
// import hero from '../assets/hero-image.jpg';
import hero from '../Assets/hero-bg.jpg';

export const HERO_CONFIG = {
  useImage: true, // Change to true to use a JPG/PNG file
  path: hero, // Replace with your actual file path
  siteName: 'Apon IT'
};

const stats = [
  { label: 'সফল গ্র্যাজুয়েট', value: '৫,০০০+', icon: Users },
  { label: 'প্রফেশনাল কোর্স', value: '৫+', icon: Briefcase },
  { label: 'সফল প্লেসমেন্ট', value: '৯২%', icon: GraduationCap },
];

const testimonials = [
  {
    name: 'Mizanur Rahaman Zoy',
    role: 'ফুল স্ট্যাক ডেভেলপার',
    content: 'আপন আইটি আমাকে টেক ক্যারিয়ারে প্রবেশের জন্য প্রয়োজনীয় দক্ষতা এবং আত্মবিশ্বাস দিয়েছে। তাদের পাঠ্যক্রম অত্যন্ত উন্নত এবং যুগোপযোগী।',
    img: 'https://image2url.com/r2/default/images/1768765679126-dfb84178-af43-4aad-bbb4-174df129f0bb.blob'
  },
  {
    name: 'Rafikunnabi Piash',
    role: 'ক্লাউড আর্কিটেক্ট',
    content: 'এখানকার হাতে-কলমে ল্যাব এবং রিয়েল-ওয়ার্ল্ড প্রজেক্টগুলো আমাকে এডাব্লুএস (AWS) সার্টিফিকেশনের জন্য নিখুঁতভাবে প্রস্তুত করেছে।',
    img: 'https://image2url.com/r2/default/images/1768765681557-a14bfc50-3d34-4bc4-b362-1ca3e818f0ed.blob'
  }
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-20 lg:py-100">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-indigo-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-blue-500 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-indigo-400 text-sm font-semibold mb-6">
                <Star className="w-4 h-4 fill-indigo-400" />
                ৫০০+ টেক পার্টনারদের দ্বারা বিশ্বস্ত
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              প্রযুক্তির ভবিষ্যতে আপনার <span className="text-indigo-400">দক্ষতা</span> অর্জন করুন
              </h1>
              <p className="text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
                আপন আইটি-তে যোগ দিন এবং  গ্রাফিক্স ডিজাইন, মাইক্রোসফট অফিস এপ্লিকেশন এর মত গুরুত্বপূর্ণ চাহিদা সম্পন্ন দক্ষতা অর্জন করুন। বিশ্বমানের টেক ক্যারিয়ারের পথে আপনার যাত্রা এখান থেকেই শুরু।
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <Link to="/courses" className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-indigo-700 transition-all transform hover:-translate-y-1 shadow-xl shadow-indigo-600/40">
              কোর্সগুলো দেখুন
              <ArrowRight className="w-5 h-5" />
            </Link>
               <Link to="/verify" className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all transform hover:-translate-y-1">
              সার্টিফিকেট যাচাই করুন
              <ShieldCheck className="w-5 h-5" />
            </Link>

              </div>
            </div>
            <div className="hidden lg:block relative">
               <img 
                src={hero}
                alt="Tech Education" 
                className="rounded-3xl shadow-2xl border border-slate-700"
               />
              <div className="mt-16 animate-bounce duration-[3000ms]">
            <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-xl p-5 rounded-[2rem] border border-white/10 shadow-2xl">
              <div className="bg-green-500 p-3 rounded-2xl">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">১০০% ভ্যালিডেটেড</div>
                <div className="text-slate-400 text-xs tracking-wide uppercase">QR ভেরিফাইড ইনস্টিটিউট</div>
              </div>
            </div>
          </div> 
            </div>
          </div>
        </div>
      </section>



      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-6 p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-all">
                <div className="bg-indigo-100 p-4 rounded-xl">
                  <stat.icon className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">সফলতার গল্প</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">আমাদের গ্র্যাজুয়েটদের কাছ থেকে শুনুন যারা এখন বিশ্বজুড়ে টেক ইন্ডাস্ট্রিতে নেতৃত্ব দিচ্ছেন।</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-indigo-600 p-10 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                <div className="flex items-center gap-4 mb-6 relative">
                  <img src={t.img} alt={t.name} className="w-16 h-16 rounded-2xl object-cover shadow-md" />
                  <div>
                    <h4 className="text-xl text-white font-bold text-slate-900">{t.name}</h4>
                    <p className="text-indigo-600 text-white font-medium text-sm">{t.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 text-white italic leading-relaxed">"{t.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-600 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] -ml-32 -mt-32 opacity-50"></div>
            <h2 className="text-4xl font-extrabold mb-6 relative">আপনার যাত্রা শুরু করতে প্রস্তুত তো?</h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-xl mx-auto relative">
              আমাদের পরবর্তী ব্যাচে ভর্তি হোন এবং ফরচুন ৫০০ কোম্পানির বিশেষজ্ঞদের কাছ থেকে মেন্টরশিপ গ্রহণ করুন।
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative">
              <Link to="/courses" className="bg-white text-indigo-600 px-10 py-4 rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-lg shadow-indigo-900/20">
                এখনই ভর্তি হোন
              </Link>
              <Link to="/about" className="bg-indigo-700 text-white px-10 py-4 rounded-xl font-bold hover:bg-indigo-800 transition-colors border border-indigo-400/30">
                আরও জানুন
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
