import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Award, Code, Users, Upload, CheckCircle, ArrowRight, Github, Figma, FileText, Zap, Lock, Globe } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-50 via-white to-red-100 bg-pattern">
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <Code className="text-red-600" size={24} />
          </div>
        </div>
        <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '1s' }}>
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <Shield className="text-red-600" size={16} />
          </div>
        </div>
        <div className="absolute bottom-40 left-20 animate-float" style={{ animationDelay: '2s' }}>
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center">
            <Award className="text-red-600" size={20} />
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-responsive-xl font-bold mb-6 animate-slide-in-up text-gray-900">
              Bringing{" "}
              <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">Transparency</span>
              <br />
              to Hackathon Contributions
            </h1>
            
            <p className="text-responsive-lg text-gray-600 mb-8 animate-slide-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.1s' }}>
              Verify real contributions, get blockchain-certified proof, and build a portfolio that recruiters can trust.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <Link
                to="/dashboard"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover-lift hover-glow transform hover:scale-105 flex items-center space-x-2 text-lg"
              >
                <Upload className="h-5 w-5" />
                <span>Start Tracking Contributions</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/organizer"
                className="bg-white text-red-600 border-2 border-red-600 hover:bg-red-50 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover-lift transform hover:scale-105 flex items-center space-x-2 text-lg"
              >
                <Users className="h-5 w-5" />
                <span>Host Your Event</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-center hover-lift transition-all duration-300 p-4 rounded-lg hover:bg-white hover:shadow-lg">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">5,000+</div>
                <div className="text-gray-600">Verified Contributions</div>
              </div>
              <div className="text-center hover-lift transition-all duration-300 p-4 rounded-lg hover:bg-white hover:shadow-lg">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">200+</div>
                <div className="text-gray-600">Hackathons Tracked</div>
              </div>
              <div className="text-center hover-lift transition-all duration-300 p-4 rounded-lg hover:bg-white hover:shadow-lg">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">98%</div>
                <div className="text-gray-600">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 animate-slide-in-up">The Problem</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
              If you've ever been part of a college hackathon, you probably know how it goes—teams are formed, projects get built, and at the end, everyone lists the project on their resumes.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">But here's the issue:</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700">There's no good way to verify who actually did what.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700">Some people code. Some work on design or pitching. Others... well, just show up.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700">When it comes time to apply for jobs or internships, recruiters have no real way of telling who actually contributed meaningfully.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700">It's all self-reported. Which means it's easy to exaggerate or even fake involvement.</p>
                </div>
              </div>
            </div>
            <div className="bg-red-50 p-8 rounded-2xl hover-lift transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-red-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Resume Inflation Problem</h4>
                <p className="text-gray-600">Everyone claims to be the "lead developer" or "project architect" with no way to verify actual contributions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-gray-50 bg-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 animate-slide-in-up">How HackLog Works</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
              Our platform uses AI and blockchain technology to create verifiable proof of your hackathon contributions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Step 1 */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 hover-lift transition-all duration-300 animate-slide-in-up hover:shadow-lg" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <Upload className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">1. Upload Your Work</h3>
              <p className="text-gray-600 mb-4">Submit your contributions after the hackathon:</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Github className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">GitHub repository links</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Figma className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Design files and mockups</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Presentation slides</span>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 hover-lift transition-all duration-300 animate-slide-in-up hover:shadow-lg" style={{ animationDelay: '0.3s' }}>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">2. AI Analysis</h3>
              <p className="text-gray-600 mb-4">Our AI analyzes your contributions:</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-600">Code commit analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-600">Design work verification</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-600">Contribution scoring</span>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 hover-lift transition-all duration-300 animate-slide-in-up hover:shadow-lg" style={{ animationDelay: '0.4s' }}>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <Award className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibent text-gray-900 mb-4">3. Get Your NFT</h3>
              <p className="text-gray-600 mb-4">Receive blockchain-verified proof:</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Lock className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-600">Tamper-proof certificate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-600">Publicly verifiable</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-600">Permanent record</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 animate-slide-in-up">Why Choose HackLog?</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
              We're revolutionizing how hackathon contributions are verified and showcased
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 hover-lift transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Tamper-Proof</h3>
              <p className="text-gray-600">Blockchain technology ensures your contributions can never be altered or faked.</p>
            </div>

            <div className="text-center p-6 hover-lift transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered</h3>
              <p className="text-gray-600">Advanced AI analyzes your actual contributions, not just team membership.</p>
            </div>

            <div className="text-center p-6 hover-lift transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Publicly Verifiable</h3>
              <p className="text-gray-600">Anyone can verify your contributions through our public NFT viewer.</p>
            </div>

            <div className="text-center p-6 hover-lift transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Recruiter Friendly</h3>
              <p className="text-gray-600">Recruiters can easily browse and filter verified contributions.</p>
            </div>

            <div className="text-center p-6 hover-lift transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Portfolio Building</h3>
              <p className="text-gray-600">Build a comprehensive portfolio of verified hackathon work.</p>
            </div>

            <div className="text-center p-6 hover-lift transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '0.7s' }}>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-Format Support</h3>
              <p className="text-gray-600">Support for code, design files, presentations, and more.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-red-600 to-red-700 animate-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-6 animate-slide-in-up">
            Ready to Verify Your Contributions?
          </h2>
          <p className="text-lg sm:text-xl text-red-100 mb-8 animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            Join thousands of developers who are building verified portfolios with HackLog
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            <Link
              to="/dashboard"
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover-lift transform hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <Upload className="h-5 w-5" />
              <span>Start as a Hacker</span>
            </Link>
            <Link
              to="/organizer"
              className="bg-red-800 text-white hover:bg-red-900 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover-lift transform hover:scale-105 flex items-center space-x-2 text-lg border-2 border-red-800 hover:border-red-900"
            >
              <Users className="h-5 w-5" />
              <span>Host an Event</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;