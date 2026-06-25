
import React from 'react';

import { Target, Eye, Award, CheckCircle2, MapPin } from 'lucide-react';
import aponPhoto from '../Assets/apon.jpeg';
import munnaPhoto from '../Assets/munna-vai.jpeg';

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
              ২০১৮ সাল থেকে আইটি প্রশিক্ষণে আমাদের <span className="text-indigo-600">পথচলা</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
             আপন আইটি প্রতিষ্ঠিত হয়েছে একটি লক্ষ্য নিয়ে: প্রাতিষ্ঠানিক শিক্ষা এবং ইন্ডাস্ট্রি চাহিদার মধ্যকার দূরত্ব ঘুচিয়ে দেওয়া। আমরা শুধু কোডিং শেখাই না; আমরা দক্ষ প্রবলেম-সলভার তৈরি করি।
            </p>
            <div className="space-y-4 mb-8">
              {[
                'আন্তর্জাতিক মানের সার্টিফিকেশন স্ট্যান্ডার্ড',
                'ইন্ডাস্ট্রি বিশেষজ্ঞ মেন্টর প্যানেল',
                '১০০% হাতে-কলমে প্র্যাকটিক্যাল ল্যাব সুবিধা',
                'লাইফটাইম ক্যারিয়ার সাপোর্ট এবং গাইডেন্স'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-green-500 w-5 h-5" />
                  {item}
                </div>
              ))}
            </div>
            
            <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">আমাদের অবস্থান</h4>
                <p className="text-slate-600 text-sm">পলাশবাড়ী বাসস্ট্যান্ড,এস. এম. টাওয়ার, স্বপ্ন সুপার শপ এর বিপরীত পাশে, আশুলিয়া, সাভার, ঢাকা</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="Assets/ga.png" className="rounded-2xl shadow-lg mt-12" alt="Office" />
            <img src="Assets/ms.png" className="rounded-2xl shadow-lg" alt="Team" />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="bg-indigo-600 p-12 rounded-[2.5rem] text-white">
            <div className="bg-indigo-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-6">আমাদের লক্ষ্য</h3>
            <p className="text-indigo-100 text-lg leading-relaxed">
              বিশ্বমানের আইটি প্রশিক্ষণ প্রদানের মাধ্যমে দক্ষ মানবসম্পদ তৈরি করা এবং দেশের ডিজিটাল অর্থনীতিতে গুরুত্বপূর্ণ ভূমিকা পালন করা।
            </p>
          </div>
          <div className="bg-slate-900 p-12 rounded-[2.5rem] text-white">
            <div className="bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <Eye className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-6">আমাদের স্বপ্ন</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              প্রযুক্তি শিক্ষার সবচেয়ে বিশ্বস্ত প্রতিষ্ঠান হিসেবে নিজেদের প্রতিষ্ঠিত করা, যেখানে প্রতিটি শিক্ষার্থী তাদের মেধার সর্বোচ্চ বিকাশ ঘটাতে পারবে।
            </p>
          </div>
        </div>

        {/* Instructors */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">আমাদের বিশেষজ্ঞ মেন্টরগণ</h2>
            <p className="text-slate-600">সেরাদের থেকে শিখুন এবং নিজেকে সেরা হিসেবে গড়ে তুলুন।</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Mizanur Rahaman Zoy', 
                role: 'Data Analyst', 
                exp: 'Engineer',
                image: 'https://image2url.com/r2/default/images/1768765679126-dfb84178-af43-4aad-bbb4-174df129f0bb.blob'
              },
              { 
                name: 'Rafikunnabi Piash', 
                role: 'UI/UX Designer', 
                exp: 'Engineer',
                image: 'https://image2url.com/r2/default/images/1768765681557-a14bfc50-3d34-4bc4-b362-1ca3e818f0ed.blob'
              },
              { 
                name: 'MD Apon', 
                role: 'Lead Graphic Designer', 
                exp: 'Director-Apon IT',
                image: aponPhoto
              }
              ,{ 
                name: 'Munna Bhai MBBS', 
                role: 'Computer Instructor', 
                exp: 'CEO-Apon IT',
                image: munnaPhoto
              }
            ].map((inst, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center group hover:shadow-xl transition-all duration-300">
                <img 
                  src={inst.image} 
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover ring-4 ring-indigo-50 group-hover:ring-indigo-100 transition-all" 
                  alt={inst.name} 
                />
                <h4 className="text-xl font-bold text-slate-900">{inst.name}</h4>
                <p className="text-indigo-600 font-medium mb-2">{inst.role}</p>
                <div className="inline-block bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-500 tracking-wider">
                  {inst.exp}
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* Credibility */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md">
            <div className="flex items-center gap-2 text-indigo-600 font-bold mb-4">
              <Award className="w-6 h-6" />
              বিশ্বব্যাপী গ্রহণযোগ্যতা
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">আন্তর্জাতিকভাবে স্বীকৃত সার্টিফিকেট</h3>
            <p className="text-slate-600">আমাদের সার্টিফিকেটগুলো কিউআর কোড ভেরিফিকেশন সিস্টেম দ্বারা সুরক্ষিত, যা দেশি-বিদেশি যেকোনো প্রতিষ্ঠানে গ্রহণযোগ্য।</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
            <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" className="h-10" alt="AWS" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Cloud_Logo.svg" className="h-10" alt="GCP" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" className="h-10" alt="Microsoft" />
          </div>
        </div>
      </div>
    </div>
  );
}
