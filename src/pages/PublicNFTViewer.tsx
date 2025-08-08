import React from 'react';
import { useParams } from 'react-router-dom';
import { Award, Github, Calendar, Users, ExternalLink, Share2, Download } from 'lucide-react';

const PublicNFTViewer: React.FC = () => {
  const { hash } = useParams<{ hash: string }>();

  // Mock NFT data - in real app, would fetch based on hash
  const nftData = {
    id: hash || '1',
    contributor: 'Alice Johnson',
    project: 'DeFi Portfolio Tracker',
    event: 'Avalanche Hackathon 2024',
    role: 'Full-Stack Developer',
    score: 94,
    skills: ['React', 'Node.js', 'Solidity', 'Web3.js', 'MongoDB'],
    description: 'Built complete backend API with RESTful endpoints, integrated smart contracts for DeFi protocol interactions, implemented real-time portfolio tracking, and created responsive frontend with React. Contributed to 70% of the codebase including core functionality.',
    verified: true,
    github: 'https://github.com/alice/defi-tracker',
    figma: 'https://figma.com/alice/defi-ui',
    mintDate: '2024-01-15T10:30:00Z',
    transactionHash: '0x1234567890abcdef1234567890abcdef12345678',
    teamMembers: ['Alice Johnson', 'Bob Smith', 'Carol Davis'],
    achievements: [
      'Best Use of Blockchain Technology',
      'Most Innovative DeFi Solution',
      'People\'s Choice Award'
    ],
    codeStats: {
      linesOfCode: 2847,
      commits: 34,
      filesModified: 28,
      testsCovered: 85
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 bg-pattern">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-8 mb-8 hover-lift transition-all duration-300 animate-slide-in-up">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Award className="h-6 sm:h-8 w-6 sm:w-8 text-red-600 animate-bounce-gentle" />
                <h1 className="text-xl sm:text-3xl font-bold text-gray-900">Verified Contribution Certificate</h1>
              </div>
              <p className="text-gray-600 text-sm sm:text-base">Blockchain-verified hackathon contribution</p>
            </div>
            <div className="flex space-x-2 sm:space-x-3">
              <button className="text-gray-600 hover:text-gray-900 p-2 border border-gray-300 rounded-lg hover-lift transition-all duration-300 hover:scale-110">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="text-gray-600 hover:text-gray-900 p-2 border border-gray-300 rounded-lg hover-lift transition-all duration-300 hover:scale-110">
                <Download className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">{nftData.contributor}</h2>
              <p className="text-base sm:text-lg text-gray-700 mb-4">{nftData.role}</p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 hover-lift transition-all duration-300">
                <h3 className="font-semibold text-red-800 mb-2 text-sm sm:text-base">{nftData.project}</h3>
                <p className="text-red-700">{nftData.event}</p>
              </div>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{nftData.description}</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-red-100 to-red-50 rounded-lg p-4 sm:p-6 border border-red-200 hover-lift transition-all duration-300 hover:shadow-lg">
                <div className="text-4xl sm:text-5xl font-bold text-red-600 mb-2 animate-pulse-slow">{nftData.score}</div>
                <p className="text-red-800 font-medium">AI Verification Score</p>
                <div className="mt-4">
                  <Award className="h-6 w-6 text-green-500 mx-auto animate-bounce-gentle" />
                  <p className="text-sm text-green-700 mt-1">Verified Authentic</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills and Technologies */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 mb-8 hover-lift transition-all duration-300">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Technologies Used</h3>
          <div className="flex flex-wrap gap-3">
            {nftData.skills.map((skill) => (
              <span key={skill} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium hover-lift transition-all duration-300 hover:scale-105 hover:bg-red-200">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Code Statistics */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 hover-lift transition-all duration-300">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Contribution Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between hover:bg-gray-50 p-2 rounded transition-all duration-300">
                <span className="text-gray-600">Lines of Code</span>
                <span className="font-semibold">{nftData.codeStats.linesOfCode.toLocaleString()}</span>
              </div>
              <div className="flex justify-between hover:bg-gray-50 p-2 rounded transition-all duration-300">
                <span className="text-gray-600">Git Commits</span>
                <span className="font-semibold">{nftData.codeStats.commits}</span>
              </div>
              <div className="flex justify-between hover:bg-gray-50 p-2 rounded transition-all duration-300">
                <span className="text-gray-600">Files Modified</span>
                <span className="font-semibold">{nftData.codeStats.filesModified}</span>
              </div>
              <div className="flex justify-between hover:bg-gray-50 p-2 rounded transition-all duration-300">
                <span className="text-gray-600">Test Coverage</span>
                <span className="font-semibold">{nftData.codeStats.testsCovered}%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 hover-lift transition-all duration-300">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Event Details</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded transition-all duration-300">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium">Date Completed</p>
                  <p className="text-sm text-gray-600">{new Date(nftData.mintDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded transition-all duration-300">
                <Users className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium">Team Members</p>
                  <p className="text-sm text-gray-600">{nftData.teamMembers.join(', ')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        {nftData.achievements.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 mb-8 hover-lift transition-all duration-300">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Awards & Recognition</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {nftData.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg hover-lift transition-all duration-300 hover:shadow-md">
                  <Award className="h-5 w-5 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Links and Verification */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 mb-8 hover-lift transition-all duration-300">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Project Links & Verification</h3>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <a
                href={nftData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 hover-lift transition-all duration-300 hover:shadow-md"
              >
                <Github className="h-5 w-5 text-gray-600" />
                <div>
                  <p className="font-medium">GitHub Repository</p>
                  <p className="text-sm text-gray-600">View source code</p>
                </div>
                <ExternalLink className="h-4 w-4 text-gray-400" />
              </a>
              {nftData.figma && (
                <a
                  href={nftData.figma}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 hover-lift transition-all duration-300 hover:shadow-md"
                >
                  <div className="w-5 h-5 bg-purple-500 rounded"></div>
                  <div>
                    <p className="font-medium">Design Files</p>
                    <p className="text-sm text-gray-600">View designs</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-gray-400" />
                </a>
              )}
            </div>
            <div className="bg-gray-50 p-4 rounded-lg hover-lift transition-all duration-300">
              <h4 className="font-medium text-gray-900 mb-2">Blockchain Verification</h4>
              <p className="text-sm text-gray-600 mb-2">Avalanche Network</p>
              <p className="text-xs text-gray-500 font-mono break-all hover:bg-white p-2 rounded transition-all duration-300">
                {nftData.transactionHash}
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-700">Verified on blockchain</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm animate-slide-in-up">
          <p>This certificate is permanently stored on the Avalanche blockchain and cannot be modified or forged.</p>
          <p className="mt-2">Powered by HackLog - Transparent Hackathon Contributions</p>
        </div>
      </div>
    </div>
  );
};

export default PublicNFTViewer;