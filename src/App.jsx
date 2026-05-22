import React, { useState } from 'react';
import { Calendar, BookOpen, Award, Users, Plus, Edit2, Trash2, CheckCircle, AlertCircle, TrendingUp, Video } from 'lucide-react';

const TutoringDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sessions, setSessions] = useState([
    { id: 1, date: 'May 18, 2026', subject: 'Mathematics', topic: 'Algebra - Quadratic Equations', notes: 'Struggled with factorization. Need practice.' },
    { id: 2, date: 'May 15, 2026', subject: 'English', topic: 'Essay Writing', notes: 'Good paragraph structure. Work on grammar.' }
  ]);
  
  const [improvements, setImprovements] = useState([
    { id: 1, area: 'Algebra', status: 'in-progress', progress: 65, lastUpdated: 'May 20' },
    { id: 2, area: 'Essay Writing', status: 'improved', progress: 80, lastUpdated: 'May 19' },
    { id: 3, area: 'Reading Comprehension', status: 'needs-work', progress: 45, lastUpdated: 'May 15' }
  ]);

  const [newSession, setNewSession] = useState({ date: '', subject: '', topic: '', notes: '' });
  const [showNewSession, setShowNewSession] = useState(false);

  const upcomingExams = [
    { subject: 'Mathematics', date: 'June 10', daysLeft: 20 },
    { subject: 'English', date: 'June 12', daysLeft: 22 },
    { subject: 'Science', date: 'June 15', daysLeft: 25 }
  ];

  const addSession = () => {
    if (newSession.date && newSession.subject) {
      setSessions([...sessions, { id: sessions.length + 1, ...newSession }]);
      setNewSession({ date: '', subject: '', topic: '', notes: '' });
      setShowNewSession(false);
    }
  };

  const deleteSession = (id) => setSessions(sessions.filter(s => s.id !== id));

  const StudyMaterials = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4">
        {['Mathematics', 'English', 'Science', 'History'].map((subject) => (
          <div key={subject} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{subject}</h3>
                  <p className="text-sm text-gray-600">Tap to view materials</p>
                </div>
              </div>
              <button className="p-2 hover:bg-blue-100 rounded-lg transition">
                <BookOpen size={20} className="text-blue-600" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const SessionNotes = () => (
    <div className="space-y-4">
      {sessions.map((session) => (
        <div key={session.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="flex gap-2 items-center">
                <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">{session.subject}</span>
                <span className="text-xs text-gray-500">{session.date}</span>
              </div>
              <h4 className="font-semibold text-gray-800 mt-2">{session.topic}</h4>
            </div>
            <button onClick={() => deleteSession(session.id)} className="text-red-500 hover:text-red-700">
              <Trash2 size={18} />
            </button>
          </div>
          <p className="text-gray-700 text-sm">{session.notes}</p>
        </div>
      ))}
      
      {showNewSession && (
        <div className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300 space-y-3">
          <input 
            type="date" 
            value={newSession.date} 
            onChange={(e) => setNewSession({...newSession, date: e.target.value})}
            className="w-full px-3 py-2 border rounded text-sm"
          />
          <input 
            placeholder="Subject (Math, English, etc.)" 
            value={newSession.subject}
            onChange={(e) => setNewSession({...newSession, subject: e.target.value})}
            className="w-full px-3 py-2 border rounded text-sm"
          />
          <input 
            placeholder="Topic" 
            value={newSession.topic}
            onChange={(e) => setNewSession({...newSession, topic: e.target.value})}
            className="w-full px-3 py-2 border rounded text-sm"
          />
          <textarea 
            placeholder="Session notes & observations" 
            value={newSession.notes}
            onChange={(e) => setNewSession({...newSession, notes: e.target.value})}
            className="w-full px-3 py-2 border rounded text-sm h-20"
          />
          <div className="flex gap-2">
            <button 
              onClick={addSession}
              className="flex-1 bg-indigo-600 text-white py-2 rounded font-semibold hover:bg-indigo-700"
            >
              Save Session
            </button>
            <button 
              onClick={() => setShowNewSession(false)}
              className="flex-1 bg-gray-300 text-gray-800 py-2 rounded font-semibold hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {!showNewSession && (
        <button 
          onClick={() => setShowNewSession(true)}
          className="w-full border-2 border-dashed border-gray-300 py-3 rounded-lg text-gray-600 hover:border-indigo-400 hover:text-indigo-600 font-semibold flex items-center justify-center gap-2"
        >
          <Plus size={20} /> Add Session Notes
        </button>
      )}
    </div>
  );

  const ImprovementTracker = () => (
    <div className="space-y-4">
      {improvements.map((item) => (
        <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              {item.status === 'improved' && <CheckCircle className="text-green-500" size={20} />}
              {item.status === 'in-progress' && <TrendingUp className="text-blue-500" size={20} />}
              {item.status === 'needs-work' && <AlertCircle className="text-orange-500" size={20} />}
              <div>
                <h4 className="font-semibold text-gray-800">{item.area}</h4>
                <p className="text-xs text-gray-500">Updated {item.lastUpdated}</p>
              </div>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all ${
                item.status === 'improved' ? 'bg-green-500' :
                item.status === 'in-progress' ? 'bg-blue-500' :
                'bg-orange-500'
              }`}
              style={{ width: `${item.progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">{item.progress}% progress</p>
        </div>
      ))}
    </div>
  );

  const ExamSchedule = () => (
    <div className="space-y-3">
      {upcomingExams.map((exam, idx) => (
        <div key={idx} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Calendar className="text-red-600" size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">{exam.subject}</h4>
              <p className="text-sm text-gray-600">{exam.date}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-red-600 text-lg">{exam.daysLeft}</p>
            <p className="text-xs text-gray-500">days left</p>
          </div>
        </div>
      ))}
    </div>
  );

  const VideoLinks = () => (
    <div className="space-y-3">
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-300 rounded-lg p-4">
        <div className="flex items-center gap-3 mb-2">
          <Video className="text-green-600" size={24} />
          <h3 className="font-semibold text-gray-800">Start a Session</h3>
        </div>
        <p className="text-sm text-gray-600 mb-4">Choose your preferred platform:</p>
        <div className="space-y-2">
          <a href="#" className="block w-full bg-green-600 text-white py-2 rounded-lg text-center font-semibold hover:bg-green-700 transition">
            📱 Start Google Meet
          </a>
          <a href="#" className="block w-full bg-green-100 text-green-800 py-2 rounded-lg text-center font-semibold hover:bg-green-200 transition">
            💬 Open WhatsApp
          </a>
          <a href="#" className="block w-full bg-cyan-100 text-cyan-800 py-2 rounded-lg text-center font-semibold hover:bg-cyan-200 transition">
            📞 FaceTime
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-1">📚 Study Dashboard</h1>
          <p className="text-indigo-100">Secondary School Study Hub</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-4 pb-24">
        
        {/* Video Meeting Quick Access */}
        {activeTab === 'overview' && (
          <div className="mt-6 mb-6">
            <VideoLinks />
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: '🏠 Overview', icon: Award },
            { id: 'materials', label: '📖 Materials', icon: BookOpen },
            { id: 'sessions', label: '📝 Sessions', icon: Users },
            { id: 'improvements', label: '📈 Progress', icon: TrendingUp },
            { id: 'exams', label: '📅 Exams', icon: Calendar }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-indigo-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Recent Sessions</p>
                    <p className="text-2xl font-bold text-indigo-600">{sessions.length}</p>
                  </div>
                  <Users className="text-indigo-300" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Areas to Improve</p>
                    <p className="text-2xl font-bold text-orange-600">{improvements.filter(i => i.status === 'needs-work').length}</p>
                  </div>
                  <TrendingUp className="text-orange-300" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Upcoming Exams</p>
                    <p className="text-2xl font-bold text-green-600">{upcomingExams.length}</p>
                  </div>
                  <Calendar className="text-green-300" size={32} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <TrendingUp size={20} className="text-blue-600" />
                Recent Improvements
              </h3>
              <div className="space-y-2">
                {improvements.filter(i => i.status === 'improved').map(item => (
                  <div key={item.id} className="flex items-center gap-2 p-2 bg-green-50 rounded">
                    <CheckCircle className="text-green-600" size={18} />
                    <span className="text-gray-700 font-semibold">{item.area}</span>
                    <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded ml-auto">{item.progress}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Materials Tab */}
        {activeTab === 'materials' && <StudyMaterials />}

        {/* Sessions Tab */}
        {activeTab === 'sessions' && <SessionNotes />}

        {/* Improvements Tab */}
        {activeTab === 'improvements' && <ImprovementTracker />}

        {/* Exams Tab */}
        {activeTab === 'exams' && <ExamSchedule />}
      </div>
    </div>
  );
};

export default TutoringDashboard;
