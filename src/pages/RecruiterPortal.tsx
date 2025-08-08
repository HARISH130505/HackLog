import React, { useState } from 'react';
import { Search, Filter, Award, Github, ExternalLink, Star } from 'lucide-react';

const RecruiterPortal: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    skill: 'all',
    event: 'all',
    score: 'all'
  });

  const mockNFTs = [
    {
      id: '1',
      contributor: 'Alice Johnson',
      project: 'DeFi Portfolio Tracker',
      event: 'Avalanche Hackathon 2024',
      role: 'Full-Stack Developer',
      score: 94,
      skills: ['React', 'Node.js', 'Solidity', 'Web3.js'],
      description: 'Built complete backend API and smart contract integration',
      verified: true,
      github: 'https://github.com/alice/defi-tracker',
      mintDate: '2024-01-15'
    },
    {
      id: '2',
      contributor: 'Bob Smith',
      project: 'AI Study Buddy',
      event: 'HackMIT 2024',
      role: 'AI/ML Engineer',
      score: 91,
      skills: ['Python', 'TensorFlow', 'OpenAI API', 'FastAPI'],
      description: 'Developed machine learning models and API endpoints',
      verified: true,
      github: 'https://github.com/bob/ai-study-buddy',
      mintDate: '2024-01-10'
    },
    {
      id: '3',
      contributor: 'Carol Davis',
      project: 'NFT Marketplace',
      event: 'ETHGlobal NYC',
      role: 'Frontend Developer & UI Designer',
      score: 88,
      skills: ['Vue.js', 'IPFS', 'Ethereum', 'Figma'],
      description: 'Created entire frontend and designed user interface',
      verified: true,
      github: 'https://github.com/carol/nft-marketplace',
      mintDate: '2024-01-05'
    }
  ];

  const filteredNFTs = mockNFTs.filter(nft => {
    const matchesSearch = nft.contributor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         nft.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         nft.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesSkill = selectedFilters.skill === 'all' || 
                        nft.skills.some(skill => skill.toLowerCase().includes(selectedFilters.skill.toLowerCase()));
    
    const matchesEvent = selectedFilters.event === 'all' || nft.event === selectedFilters.event;
    
    const matchesScore = selectedFilters.score === 'all' || 
                        (selectedFilters.score === 'high' && nft.score >= 90) ||
                        (selectedFilters.score === 'medium' && nft.score >= 80 && nft.score < 90) ||
                        (selectedFilters.score === 'low' && nft.score < 80);

    return matchesSearch && matchesSkill && matchesEvent && matchesScore;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 bg-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 animate-slide-in-up">Recruiter Portal</h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">Browse verified hackathon contributions and discover talent</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 mb-8 hover-lift transition-all duration-300">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by contributor, project, or skills..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div>
              <select 
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                value={selectedFilters.skill}
                onChange={(e) => setSelectedFilters({...selectedFilters, skill: e.target.value})}
              >
                <option value="all">All Skills</option>
                <option value="react">React</option>
                <option value="python">Python</option>
                <option value="solidity">Solidity</option>
                <option value="node">Node.js</option>
              </select>
            </div>
            <div>
              <select 
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 hover:border-red-300"
                value={selectedFilters.score}
                onChange={(e) => setSelectedFilters({...selectedFilters, score: e.target.value})}
              >
                <option value="all">All Scores</option>
                <option value="high">90+ Score</option>
                <option value="medium">80-89 Score</option>
                <option value="low">Below 80</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600 text-sm sm:text-base animate-slide-in-up">{filteredNFTs.length} verified contributors found</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
          {filteredNFTs.map((nft) => (
            <div key={nft.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md hover-lift transition-all duration-300 hover:border-red-200 animate-slide-in-up">
              <div className="p-4 sm:p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">{nft.contributor}</h3>
                    <p className="text-gray-600">{nft.role}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {nft.verified && <Award className="h-5 w-5 text-green-500" />}
                    <div className="text-right">
                      <div className="text-xl sm:text-2xl font-bold text-red-600">{nft.score}</div>
                      <div className="text-sm text-gray-500">AI Score</div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="font-medium text-gray-900 mb-1 text-sm sm:text-base">{nft.project}</p>
                  <p className="text-sm text-gray-600 mb-2">{nft.event}</p>
                  <p className="text-sm text-gray-700">{nft.description}</p>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {nft.skills.map((skill) => (
                      <span key={skill} className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500">
                    Minted: {new Date(nft.mintDate).toLocaleDateString()}
                  </div>
                  <div className="flex space-x-2 sm:space-x-3">
                    <a
                      href={nft.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-900 transition-all duration-300 hover:scale-110"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <button className="text-red-600 hover:text-red-700 transition-all duration-300 hover:scale-110">
                      <ExternalLink className="h-5 w-5" />
                    </button>
                    <button className="text-yellow-500 hover:text-yellow-600 transition-all duration-300 hover:scale-110">
                      <Star className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredNFTs.length === 0 && (
          <div className="text-center py-12 animate-slide-in-up">
            <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}

        {/* Stats Panel */}
        <div className="mt-8 sm:mt-12 bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 hover-lift transition-all duration-300">
          <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-6">Platform Statistics</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="text-center hover-lift transition-all duration-300 p-3 rounded-lg hover:bg-red-50">
              <div className="text-3xl font-bold text-red-600 mb-2">1,247</div>
              <p className="text-sm text-gray-600">Total NFTs Minted</p>
            </div>
            <div className="text-center hover-lift transition-all duration-300 p-3 rounded-lg hover:bg-red-50">
              <div className="text-3xl font-bold text-red-600 mb-2">89</div>
              <p className="text-sm text-gray-600">Active Events</p>
            </div>
            <div className="text-center hover-lift transition-all duration-300 p-3 rounded-lg hover:bg-red-50">
              <div className="text-3xl font-bold text-red-600 mb-2">456</div>
              <p className="text-sm text-gray-600">Verified Contributors</p>
            </div>
            <div className="text-center hover-lift transition-all duration-300 p-3 rounded-lg hover:bg-red-50">
              <div className="text-3xl font-bold text-red-600 mb-2">92%</div>
              <p className="text-sm text-gray-600">Verification Rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterPortal;