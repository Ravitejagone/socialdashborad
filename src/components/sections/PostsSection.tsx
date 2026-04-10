"use client";

import React, { useState } from 'react';
import { Send, Image as ImageIcon, Calendar, Clock, Heart, MessageCircle } from 'lucide-react';
import { useToast } from '@/components/ui/toast';

export function PostsSection() {
  const { addToast, ToastContainer } = useToast();
  const [activeTab, setActiveTab] = useState('create');
  const [content, setContent] = useState('');
  const [firstComment, setFirstComment] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const scheduledPosts = [
    { id: 1, content: 'Summer vibes! ☀️', date: '2024-04-12', time: '10:00', platform: 'Instagram' },
    { id: 2, content: 'Exciting news coming soon... 🚀', date: '2024-04-15', time: '18:30', platform: 'Twitter' },
  ];

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduledDate || !scheduledTime) {
      addToast({ type: 'warning', description: 'Please set both a schedule date and time.' });
      return;
    }
    addToast({
      type: 'success',
      description: `Post scheduled for ${scheduledDate} at ${scheduledTime}!`
    });
    setContent('');
    setFirstComment('');
    setScheduledDate('');
    setScheduledTime('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-700 dark">
      {/* Adding a dark container wrapper to match the exact dark navy theme from the screenshot */}
      <div className="bg-[#0B1120] text-slate-200 min-h-[80vh] rounded-[2.5rem] p-8 sm:p-12 shadow-2xl border border-slate-800/50">
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Instagram Scheduler</h1>
          <div className="flex justify-center">
            <div className="bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 inline-flex shadow-inner">
              <button 
                onClick={() => setActiveTab('create')}
                className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'create' 
                    ? 'bg-[#6C5CE7] text-white shadow-[0_0_20px_rgba(108,92,231,0.4)]' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                New Post
              </button>
              <button 
                onClick={() => setActiveTab('scheduled')}
                className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'scheduled' 
                    ? 'bg-[#6C5CE7] text-white shadow-[0_0_20px_rgba(108,92,231,0.4)]' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Scheduled Posts
              </button>
            </div>
          </div>
        </div>

        {activeTab === 'create' ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-[#151B2B] border border-slate-800/60 p-8 rounded-[2rem] shadow-xl">
                <form onSubmit={handlePostSubmit} className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-400 ml-1">Caption</label>
                    <textarea 
                      className="w-full h-48 bg-[#0B1120]/50 border border-slate-700/50 rounded-2xl p-5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50 transition-all placeholder:text-slate-600 resize-none leading-relaxed"
                      placeholder="Write your caption here..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-400 ml-1">First Comment (Optional)</label>
                    <textarea 
                      className="w-full h-24 bg-[#0B1120]/50 border border-slate-700/50 rounded-2xl p-5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50 transition-all placeholder:text-slate-600 resize-none leading-relaxed"
                      placeholder="Add hashtags or extra info in first comment..."
                      value={firstComment}
                      onChange={(e) => setFirstComment(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-slate-400 ml-1">Schedule Date</label>
                      <div className="relative group">
                        <Calendar className="absolute left-4 top-4 w-5 h-5 text-slate-500 group-focus-within:text-[#6C5CE7] transition-colors" />
                        <input 
                          type="date" 
                          className="w-full bg-[#0B1120]/50 border border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50 transition-all [color-scheme:dark]"
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-slate-400 ml-1">Schedule Time</label>
                      <div className="relative group">
                        <Clock className="absolute left-4 top-4 w-5 h-5 text-slate-500 group-focus-within:text-[#6C5CE7] transition-colors" />
                        <input 
                          type="time" 
                          className="w-full bg-[#0B1120]/50 border border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50 transition-all [color-scheme:dark]"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#6C5CE7] hover:bg-[#5b4cdb] text-white font-bold py-4 rounded-2xl shadow-[0_10px_20px_-10px_rgba(108,92,231,0.5)] transform transition-all active:scale-[0.99] flex items-center justify-center space-x-2 mt-4"
                  >
                    <Send className="w-5 h-5" />
                    <span>Schedule Post Now</span>
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#151B2B] border border-slate-800/60 p-6 rounded-[2rem] sticky top-24 shadow-xl">
                <h4 className="text-lg font-bold text-slate-100 mb-6 flex items-center space-x-2">
                  <ImageIcon className="w-5 h-5 text-[#6C5CE7]" />
                  <span>Mobile Preview</span>
                </h4>
                
                {/* Mobile Phone Mockup */}
                <div className="bg-white rounded-[2.5rem] p-4 shadow-2xl border-8 border-[#0B1120] aspect-[9/16] max-w-[300px] mx-auto flex flex-col overflow-hidden relative">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-slate-200 rounded-full" />
                  
                  {/* Mockup Header */}
                  <div className="flex items-center space-x-3 mb-4 mt-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-pink-500 p-[2px]">
                      <div className="w-full h-full rounded-full bg-white border border-white" />
                    </div>
                    <div className="h-2.5 w-24 bg-slate-100 rounded-full" />
                  </div>
                  
                  {/* Mockup Image Area */}
                  <div className="aspect-square w-full bg-slate-50 rounded-xl flex items-center justify-center mb-4 border border-slate-100/50">
                    <ImageIcon className="w-12 h-12 text-slate-200" />
                  </div>
                  
                  {/* Mockup Profile Name */}
                  <div className="px-1 text-slate-800 text-[13px] font-bold">Your Brand Name</div>
                  
                  {/* Mockup Caption */}
                  <div className="px-1 mt-1 text-slate-500 text-[12px] leading-relaxed line-clamp-4">
                    {content || <span className="text-slate-300 italic">Captions appear here...</span>}
                  </div>
                  
                  {/* Mockup First Comment */}
                  {firstComment && (
                    <div className="mt-3 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">First Comment</p>
                      <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{firstComment}</p>
                    </div>
                  )}
                  
                  {/* Mockup Interaction Icons */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between pb-2">
                     <div className="flex space-x-4 text-slate-300 px-1">
                        <Heart className="w-5 h-5" />
                        <MessageCircle className="w-5 h-5" />
                        <Send className="w-5 h-5" />
                     </div>
                  </div>

                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-200 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#151B2B] border border-slate-800/60 rounded-[2rem] overflow-hidden shadow-xl">
            <div className="p-8 border-b border-slate-800/60">
              <h3 className="text-xl font-bold text-white">Upcoming Posts</h3>
            </div>
            <div className="divide-y divide-slate-800/60">
              {scheduledPosts.map(post => (
                <div key={post.id} className="p-6 flex items-center justify-between hover:bg-[#1A2235] transition-colors">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-[#0B1120] border border-slate-800/50 rounded-2xl flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-slate-600" />
                    </div>
                    <div>
                      <p className="text-slate-200 font-medium mb-2">{post.content}</p>
                      <div className="flex items-center space-x-3 text-xs text-slate-500">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{post.date}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{post.time}</span>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#6C5CE7]/10 text-[#6C5CE7] font-bold uppercase truncate max-w-[80px]">
                          {post.platform}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-red-400 transition-colors">
                      Remove
                    </button>
                    <button className="bg-[#0B1120] hover:bg-slate-800 text-slate-300 border border-slate-700/50 px-5 py-2.5 rounded-xl text-sm font-bold transition-all">
                      Edit Post
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
}
