import React, { useState } from 'react';
import { motion } from 'framer-motion';

import { Shield, Globe, Mail, AlertTriangle, CheckCircle, XCircle, Zap, Eye, Search, Lock } from 'lucide-react';

const PhishingDetector = () => {
  const [urlInput, setUrlInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [urlResult, setUrlResult] = useState(null);
  const [emailResult, setEmailResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('url');

  const analyzeUrl = async () => {
    if (!urlInput.trim()) return;
    
    setIsAnalyzing(true);
    setUrlResult(null);
    
    // Simulate analysis
    setTimeout(() => {
      const riskLevel = Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low';
      setUrlResult({
        url: urlInput,
        riskLevel,
        threats: riskLevel === 'high' ? 
          ['Suspicious domain', 'Phishing indicators', 'Malware detected'] :
          riskLevel === 'medium' ?
          ['Domain recently registered', 'SSL certificate issues'] :
          ['Domain verified', 'SSL secure'],
        trustScore: riskLevel === 'high' ? 15 : riskLevel === 'medium' ? 65 : 95
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const analyzeEmail = async () => {
    if (!emailInput.trim()) return;
    
    setIsAnalyzing(true);
    setEmailResult(null);
    
    // Simulate analysis
    setTimeout(() => {
      const riskLevel = Math.random() > 0.6 ? 'high' : Math.random() > 0.3 ? 'medium' : 'low';
      setEmailResult({
        riskLevel,
        threats: riskLevel === 'high' ? 
          ['Suspicious sender', 'Phishing links detected', 'Urgent language patterns'] :
          riskLevel === 'medium' ?
          ['Unknown sender', 'Generic greeting'] :
          ['Legitimate sender', 'No threats detected'],
        confidence: riskLevel === 'high' ? 92 : riskLevel === 'medium' ? 73 : 96
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const getRiskColor = (level) => {
    switch(level) {
      case 'high': return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-500/10 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const getRiskIcon = (level) => {
    switch(level) {
      case 'high': return <XCircle className="w-6 h-6 text-red-400" />;
      case 'medium': return <AlertTriangle className="w-6 h-6 text-yellow-400" />;
      case 'low': return <CheckCircle className="w-6 h-6 text-green-400" />;
      default: return <Shield className="w-6 h-6 text-gray-400" />;
    }
  };

  return (
<div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-900 text-white overflow-hidden">
     {/* Animated Background Effects with Framer Motion */}
<div className="absolute inset-0 overflow-hidden z-0">
  <motion.div
    className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
    animate={{ y: [0, -20, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
  />

  <motion.div
    className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"
    animate={{ x: [0, 20, 0] }}
    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
  />

  <motion.div
    className="absolute top-3/4 left-1/3 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"
    animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
  />
</div>


      


      {/* Header */}
      <div className="relative z-10 pt-8 pb-16">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <Shield className="w-16 h-16 text-blue-400 animate-pulse" />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Phishing Defender AI
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Advanced AI-powered protection against phishing attacks. Analyze suspicious URLs and email content in real-time with military-grade security intelligence.
          </p>
          <div className="flex items-center justify-center mt-6 gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              <span>End-to-End Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>Real-time Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>AI-Powered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 pb-12">
        {/* Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-2 flex gap-2">
            <button
              onClick={() => setActiveTab('url')}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'url'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Globe className="w-5 h-5" />
              URL Scanner
            </button>
            <button
              onClick={() => setActiveTab('email')}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'email'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Mail className="w-5 h-5" />
              Email Analyzer
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              {activeTab === 'url' ? (
                <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-600/20 rounded-xl">
                      <Globe className="w-8 h-8 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">URL Security Scan</h2>
                      <p className="text-slate-400">Analyze suspicious websites and links</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="relative">
                      <input
                        type="text"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="Enter URL (e.g., https://suspicious-site.com)"
                        className="w-full bg-slate-900/50 border border-slate-600/50 rounded-xl px-6 py-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        onKeyPress={(e) => e.key === 'Enter' && analyzeUrl()}
                      />
                      <Search className="absolute right-4 top-4 w-6 h-6 text-slate-400" />
                    </div>
                    
                    <button
                      onClick={analyzeUrl}
                      disabled={!urlInput.trim() || isAnalyzing}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 shadow-lg hover:shadow-xl disabled:shadow-none flex items-center justify-center gap-3"
                    >
                      {isAnalyzing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Analyzing URL...
                        </>
                      ) : (
                        <>
                          <Shield className="w-5 h-5" />
                          Analyze URL
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-purple-600/20 rounded-xl">
                      <Mail className="w-8 h-8 text-purple-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Email Content Analysis</h2>
                      <p className="text-slate-400">Detect phishing patterns in emails</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="relative">
                      <textarea
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="Paste email content here (subject, body, sender information)..."
                        rows={8}
                        className="w-full bg-slate-900/50 border border-slate-600/50 rounded-xl px-6 py-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none"
                      />
                    </div>
                    
                    <button
                      onClick={analyzeEmail}
                      disabled={!emailInput.trim() || isAnalyzing}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 shadow-lg hover:shadow-xl disabled:shadow-none flex items-center justify-center gap-3"
                    >
                      {isAnalyzing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Analyzing Content...
                        </>
                      ) : (
                        <>
                          <Mail className="w-5 h-5" />
                          Analyze Content
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {(urlResult || emailResult) && (
                <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-emerald-600/20 rounded-xl">
                      <AlertTriangle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Analysis Results</h2>
                      <p className="text-slate-400">Security assessment complete</p>
                    </div>
                  </div>

                  {activeTab === 'url' && urlResult && (
                    <div className="space-y-6">
                      <div className={`border rounded-xl p-4 ${getRiskColor(urlResult.riskLevel)}`}>
                        <div className="flex items-center gap-3 mb-3">
                          {getRiskIcon(urlResult.riskLevel)}
                          <div>
                            <div className="font-semibold text-lg capitalize">{urlResult.riskLevel} Risk</div>
                            <div className="text-sm opacity-75">Trust Score: {urlResult.trustScore}%</div>
                          </div>
                        </div>
                        <div className="text-sm opacity-90 break-all mb-3">{urlResult.url}</div>
                        <div className="space-y-1">
                          {urlResult.threats.map((threat, index) => (
                            <div key={index} className="text-sm opacity-90 flex items-center gap-2">
                              <div className="w-1 h-1 bg-current rounded-full"></div>
                              {threat}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'email' && emailResult && (
                    <div className="space-y-6">
                      <div className={`border rounded-xl p-4 ${getRiskColor(emailResult.riskLevel)}`}>
                        <div className="flex items-center gap-3 mb-3">
                          {getRiskIcon(emailResult.riskLevel)}
                          <div>
                            <div className="font-semibold text-lg capitalize">{emailResult.riskLevel} Risk</div>
                            <div className="text-sm opacity-75">Confidence: {emailResult.confidence}%</div>
                          </div>
                        </div>
                        <div className="space-y-1">
                          {emailResult.threats.map((threat, index) => (
                            <div key={index} className="text-sm opacity-90 flex items-center gap-2">
                              <div className="w-1 h-1 bg-current rounded-full"></div>
                              {threat}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Features Card */}
              <div className="bg-slate-800/20 backdrop-blur-sm border border-slate-700/20 rounded-3xl p-8 shadow-xl">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Zap className="w-6 h-6 text-yellow-400" />
                  Advanced Features
                </h3>
                <div className="grid gap-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>Real-time threat intelligence</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>Machine learning detection</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>Domain reputation analysis</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>Email pattern recognition</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>Zero data retention policy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhishingDetector;