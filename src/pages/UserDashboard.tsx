import React, { useState } from 'react';
import { Upload, Github, Figma, FileText, Award, BarChart3, ExternalLink } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('upload');

  const mockNFTs = [
    {
      id: '1',
      event: 'Hack the North 2024',
      project: 'EcoTracker App',
      role: 'Full-Stack Developer',
      score: 92,
      skills: ['React', 'Node.js', 'MongoDB'],
      minted: true
    },
    {
      id: '2',
      event: 'HackMIT 2024',
      project: 'AI Study Buddy',
      role: 'Frontend Developer',
      score: 87,
      skills: ['Vue.js', 'Python', 'OpenAI API'],
      minted: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 bg-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 animate-slide-in-up">Your Dashboard</h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">Upload your hackathon contributions and track your verified NFTs</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8 hover-lift transition-all duration-300">
          <div className="border-b border-gray-200">
            <nav className="flex flex-wrap gap-2 sm:space-x-8 px-4 sm:px-6 overflow-x-auto">
              <button
                onClick={() => setActiveTab('upload')}
                className={`py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'upload'
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-red-300'
                }`}
              >
                <Upload className="h-4 w-4 inline mr-2" />
                Upload Contributions
              </button>
              <button
                onClick={() => setActiveTab('nfts')}
                className={`py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'nfts'
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-red-300'
                }`}
              >
                <Award className="h-4 w-4 inline mr-2" />
                Your NFTs
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  activeTab === 'analytics'
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-red-300'
                }`}
              >
                <BarChart3 className="h-4 w-4 inline mr-2" />
                AI Scores
              </button>
            </nav>
          </div>

          {/* Upload Tab */}
          {activeTab === 'upload' && (
            <div className="p-4 sm:p-6 animate-slide-in-up">
              <div className="mb-6">
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-4">Submit Your Hackathon Contributions</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hackathon Event
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300">
                      <option>Select an event...</option>
                      <option>Hack the North 2024</option>
                      <option>HackMIT 2024</option>
                      <option>TreeHacks 2024</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Name
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                      placeholder="Enter project name"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border-2 border-dashed border-gray-300 hover:border-red-400 hover-lift transition-all duration-300 hover:shadow-md">
                  <Github className="h-8 w-8 text-gray-400 mb-3" />
                  <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">GitHub Repository</h4>
                  <p className="text-sm text-gray-600 mb-4">Link your project's GitHub repository for code analysis</p>
                  <input
                    type="url"
                    placeholder="https://github.com/user/repo"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border-2 border-dashed border-gray-300 hover:border-red-400 hover-lift transition-all duration-300 hover:shadow-md">
                  <Figma className="h-8 w-8 text-gray-400 mb-3" />
                  <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Design Files</h4>
                  <p className="text-sm text-gray-600 mb-4">Upload Figma files, wireframes, or design mockups</p>
                  <input
                    type="url"
                    placeholder="Figma file URL"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border-2 border-dashed border-gray-300 hover:border-red-400 hover-lift transition-all duration-300 hover:shadow-md sm:col-span-2 lg:col-span-1">
                  <FileText className="h-8 w-8 text-gray-400 mb-3" />
                  <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Presentation</h4>
                  <p className="text-sm text-gray-600 mb-4">Upload your pitch deck or presentation slides</p>
                  <input
                    type="file"
                    accept=".pdf,.ppt,.pptx"
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-red-50 file:text-red-600 hover:file:bg-red-100 file:transition-all file:duration-300"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe Your Contribution
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 h-24 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                  placeholder="Briefly describe what you worked on (e.g., built REST APIs, designed UI components, created pitch deck...)"
                />
              </div>

              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover-lift hover-glow transform hover:scale-105">
                Submit for Analysis
              </button>
            </div>
          )}

          {/* NFTs Tab */}
          {activeTab === 'nfts' && (
            <div className="p-4 sm:p-6 animate-slide-in-up">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-6">Your Verified Contributions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {mockNFTs.map((nft) => (
                  <div key={nft.id} className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md hover-lift transition-all duration-300 hover:border-red-200">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                        {nft.event}
                      </div>
                      {nft.minted && <Award className="h-5 w-5 text-green-500" />}
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">{nft.project}</h4>
                    <p className="text-sm text-gray-600 mb-3">{nft.role}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xl sm:text-2xl font-bold text-red-600">{nft.score}</div>
                      <div className="text-sm text-gray-500">AI Score</div>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {nft.skills.map((skill) => (
                        <span key={skill} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <button className="w-full bg-red-50 text-red-600 hover:bg-red-100 py-2 rounded-lg font-medium transition-all duration-300 hover-lift flex items-center justify-center space-x-2 hover:scale-105">
                      <ExternalLink className="h-4 w-4" />
                      <span>View NFT</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="p-4 sm:p-6 animate-slide-in-up">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-6">Your AI Performance Scores</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-4 sm:p-6 border border-gray-200 rounded-lg hover-lift transition-all duration-300 hover:shadow-md">
                  <h4 className="font-medium text-gray-900 mb-4">Overall Performance</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Code Contribution</span>
                        <span>92%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full transition-all duration-1000 animate-pulse-slow" style={{width: '92%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Design Work</span>
                        <span>78%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full transition-all duration-1000 animate-pulse-slow" style={{width: '78%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Documentation</span>
                        <span>85%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full transition-all duration-1000 animate-pulse-slow" style={{width: '85%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 sm:p-6 border border-gray-200 rounded-lg hover-lift transition-all duration-300 hover:shadow-md">
                  <h4 className="font-medium text-gray-900 mb-4">Recent Activity</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded transition-all duration-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">NFT minted for HackMIT project</span>
                    </div>
                    <div className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded transition-all duration-300">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">AI analysis completed</span>
                    </div>
                    <div className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded transition-all duration-300">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Submission under review</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;