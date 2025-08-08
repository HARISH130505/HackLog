import React, { useState } from 'react';
import { Plus, Calendar, Users, CheckCircle, X, Eye } from 'lucide-react';

const OrganizerPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('events');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const mockEvents = [
    {
      id: '1',
      name: 'Avalanche Hackathon 2024',
      date: '2024-03-15',
      participants: 250,
      submissions: 18,
      status: 'active'
    },
    {
      id: '2',
      name: 'Winter Developer Summit',
      date: '2024-02-20',
      participants: 180,
      submissions: 12,
      status: 'completed'
    }
  ];

  const mockSubmissions = [
    {
      id: '1',
      project: 'DeFi Portfolio Tracker',
      team: ['Alice Johnson', 'Bob Smith', 'Carol Davis'],
      event: 'Avalanche Hackathon 2024',
      status: 'pending',
      submitted: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      project: 'NFT Marketplace',
      team: ['David Wilson', 'Emma Brown'],
      event: 'Avalanche Hackathon 2024',
      status: 'approved',
      submitted: '2024-01-14T15:45:00Z'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 bg-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 animate-slide-in-up">Organizer Panel</h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">Manage hackathon events and review participant submissions</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8 hover-lift transition-all duration-300">
          <div className="border-b border-gray-200">
            <nav className="flex flex-wrap gap-2 sm:space-x-8 px-4 sm:px-6 overflow-x-auto">
              <button
                onClick={() => setActiveTab('events')}
                className={`py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'events'
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-red-300'
                }`}
              >
                <Calendar className="h-4 w-4 inline mr-2" />
                My Events
              </button>
              <button
                onClick={() => setActiveTab('submissions')}
                className={`py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'submissions'
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-red-300'
                }`}
              >
                <Users className="h-4 w-4 inline mr-2" />
                Submissions
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'analytics'
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-red-300'
                }`}
              >
                <CheckCircle className="h-4 w-4 inline mr-2" />
                NFT Status
              </button>
            </nav>
          </div>

          {/* Events Tab */}
          {activeTab === 'events' && (
            <div className="p-4 sm:p-6 animate-slide-in-up">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base sm:text-lg font-medium text-gray-900">Your Hackathon Events</h3>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover-lift hover-glow flex items-center space-x-2 text-sm sm:text-base"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create Event</span>
                </button>
              </div>

              <div className="grid gap-6">
                {mockEvents.map((event) => (
                  <div key={event.id} className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover-lift transition-all duration-300 hover:shadow-md hover:border-red-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{event.name}</h4>
                        <p className="text-gray-600 mb-4">Event Date: {new Date(event.date).toLocaleDateString()}</p>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-2 sm:space-y-0">
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{event.participants} participants</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{event.submissions} submissions</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {event.status}
                        </span>
                        <button className="text-red-600 hover:text-red-700 font-medium transition-all duration-300 hover:scale-105">
                          Manage
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submissions Tab */}
          {activeTab === 'submissions' && (
            <div className="p-4 sm:p-6 animate-slide-in-up">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-6">Pending Submissions</h3>
              <div className="overflow-x-auto hover-lift transition-all duration-300">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50 hover:bg-gray-100 transition-all duration-300">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Project
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Team Members
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Event
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockSubmissions.map((submission) => (
                      <tr key={submission.id} className="hover:bg-gray-50 transition-all duration-300">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{submission.project}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {submission.team.join(', ')}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{submission.event}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            submission.status === 'approved' 
                              ? 'bg-green-100 text-green-800'
                              : submission.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {submission.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-indigo-600 hover:text-indigo-900 transition-all duration-300 hover:scale-110">
                              <Eye className="h-4 w-4" />
                            </button>
                            {submission.status === 'pending' && (
                              <>
                                <button className="text-green-600 hover:text-green-900 transition-all duration-300 hover:scale-110">
                                  <CheckCircle className="h-4 w-4" />
                                </button>
                                <button className="text-red-600 hover:text-red-900 transition-all duration-300 hover:scale-110">
                                  <X className="h-4 w-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="p-4 sm:p-6 animate-slide-in-up">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-6">NFT Minting Status</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                <div className="bg-green-50 p-4 sm:p-6 rounded-lg border border-green-200 hover-lift transition-all duration-300 hover:shadow-md">
                  <div className="text-2xl font-bold text-green-600 mb-2">42</div>
                  <p className="text-green-800 font-medium">NFTs Minted</p>
                </div>
                <div className="bg-yellow-50 p-4 sm:p-6 rounded-lg border border-yellow-200 hover-lift transition-all duration-300 hover:shadow-md">
                  <div className="text-2xl font-bold text-yellow-600 mb-2">8</div>
                  <p className="text-yellow-800 font-medium">In Progress</p>
                </div>
                <div className="bg-gray-50 p-4 sm:p-6 rounded-lg border border-gray-200 hover-lift transition-all duration-300 hover:shadow-md sm:col-span-2 lg:col-span-1">
                  <div className="text-2xl font-bold text-gray-600 mb-2">3</div>
                  <p className="text-gray-800 font-medium">Failed</p>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover-lift transition-all duration-300 hover:shadow-md">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h4 className="font-medium text-gray-900">Recent NFT Activity</h4>
                </div>
                <div className="divide-y divide-gray-200">
                  {[
                    { project: 'DeFi Portfolio Tracker', status: 'minted', time: '2 hours ago' },
                    { project: 'NFT Marketplace', status: 'processing', time: '4 hours ago' },
                    { project: 'Social Media Analytics', status: 'minted', time: '1 day ago' },
                  ].map((item, index) => (
                    <div key={index} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-all duration-300">
                      <div>
                        <p className="font-medium text-gray-900">{item.project}</p>
                        <p className="text-sm text-gray-500">{item.time}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        item.status === 'minted' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Create Event Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-slide-in-up">
            <div className="bg-white rounded-lg max-w-md w-full p-4 sm:p-6 hover-lift transition-all duration-300">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Event</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Event Name</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                    placeholder="Enter event name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Event Date</label>
                  <input 
                    type="date" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 h-20 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                    placeholder="Event description..."
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300 hover-lift"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300 hover-lift hover-glow">
                  Create Event
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerPanel;