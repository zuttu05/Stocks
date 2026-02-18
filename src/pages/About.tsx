import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Zap, 
  Target,
  BarChart3,
  Cpu,
  Network,
  Layers,
  GitBranch,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

const About: React.FC = () => {
  const technologies = [
    {
      icon: Brain,
      name: 'GRU Networks',
      description: 'Gated Recurrent Units for sequential data processing and pattern recognition in time series.',
    },
    {
      icon: Target,
      name: 'Attention Mechanism',
      description: 'Focuses on relevant time steps and features, improving prediction accuracy significantly.',
    },
    {
      icon: Network,
      name: 'TCN Architecture',
      description: 'Temporal Convolutional Networks capture long-term dependencies in stock price movements.',
    },
    {
      icon: Layers,
      name: 'Hybrid Ensemble',
      description: 'Combines multiple models for robust predictions across different market conditions.',
    },
  ];

  const features = [
    'Real-time stock trend prediction',
    'ATR-based volatility analysis',
    'Clear BUY/SELL/HOLD signals',
    'Confidence scoring system',
    'Price range forecasting',
    'Historical prediction tracking',
    'AI-powered financial chatbot',
    'Export data to CSV',
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">About StockAI</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            AI-Powered <span className="gradient-text">Stock Prediction</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            StockAI combines cutting-edge deep learning technologies with financial expertise 
            to deliver accurate stock market predictions and actionable trading insights.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card-strong p-8 mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground mb-4">
                We believe that artificial intelligence can democratize access to sophisticated 
                financial analysis tools. Our mission is to empower individual investors with 
                the same predictive capabilities that were once exclusive to institutional traders.
              </p>
              <p className="text-muted-foreground">
                By combining deep learning with intuitive design, we make complex financial 
                predictions accessible to everyone.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">95%</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">50K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">1M+</div>
                <div className="text-sm text-muted-foreground">Predictions</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">AI Support</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Our <span className="gradient-text">AI Technology</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {technologies.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{tech.name}</h3>
                      <p className="text-sm text-muted-foreground">{tech.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Platform <span className="gradient-text">Features</span>
          </h2>
          <div className="glass-card p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            System <span className="gradient-text">Architecture</span>
          </h2>
          <div className="glass-card p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="font-medium">React Frontend</p>
                  <p className="text-xs text-muted-foreground">User Interface</p>
                </div>
              </div>
              
              <GitBranch className="w-6 h-6 text-muted-foreground hidden md:block" />
              
              <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="font-medium">Node.js API</p>
                  <p className="text-xs text-muted-foreground">Backend Service</p>
                </div>
              </div>
              
              <GitBranch className="w-6 h-6 text-muted-foreground hidden md:block" />
              
              <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="font-medium">Python FastAPI</p>
                  <p className="text-xs text-muted-foreground">ML Inference</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card border-yellow-500/30 bg-yellow-500/5 p-6"
        >
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-400 mb-2">Important Disclaimer</h3>
              <p className="text-sm text-muted-foreground">
                StockAI provides predictions based on historical data and machine learning models. 
                These predictions are for informational purposes only and should not be considered 
                as financial advice. Always conduct your own research and consult with a qualified 
                financial advisor before making investment decisions. Past performance does not 
                guarantee future results. Investing in stocks involves risk, including possible 
                loss of principal.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
