import './App.css'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Zap, Shield, Globe, Users, CheckCircle2 } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Zap className="text-blue-600" size={32} />
              <span className="text-2xl font-bold text-slate-900">AgenticHub</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-slate-900 transition">Features</a>
              <a href="#about" className="text-slate-600 hover:text-slate-900 transition">About</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 transition">Contact</a>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Build the Future with <span className="text-blue-600">Intelligent Solutions</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Empower your business with cutting-edge technology and innovative tools designed to drive growth and efficiency.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" className="gap-2">
                Start Free Trial <ArrowRight size={20} />
              </Button>
              <Button size="lg" variant="outline">Learn More</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-xl overflow-hidden shadow-2xl">
            <img 
              src="/images/hero-office.jpg" 
              alt="Modern office workspace with technology"
              className="w-full h-auto"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x600/png'; }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-slate-600">Everything you need to succeed in one place</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-600 transition">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="text-blue-600" size={24} />
                </div>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>
                  Experience blazing fast performance with optimized infrastructure and cutting-edge technology.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-600 transition">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="text-blue-600" size={24} />
                </div>
                <CardTitle>Secure & Reliable</CardTitle>
                <CardDescription>
                  Enterprise-grade security with 99.9% uptime guarantee to keep your data safe and accessible.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-600 transition">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="text-blue-600" size={24} />
                </div>
                <CardTitle>Global Reach</CardTitle>
                <CardDescription>
                  Deploy worldwide with our global network infrastructure spanning across multiple continents.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">10K+</div>
              <div className="text-slate-600">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50M+</div>
              <div className="text-slate-600">Transactions</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
              <div className="text-slate-600">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-slate-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/team-collaboration.jpg" 
                alt="Team collaboration in modern office"
                className="rounded-xl shadow-xl w-full h-auto"
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/png'; }}
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Built for Modern Teams</h2>
              <p className="text-lg text-slate-600 mb-6">
                We understand the challenges of modern business. That's why we've built a platform that combines powerful features with intuitive design.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <div className="font-semibold text-slate-900">Easy Integration</div>
                    <div className="text-slate-600">Connect with your existing tools seamlessly</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <div className="font-semibold text-slate-900">Scalable Solution</div>
                    <div className="text-slate-600">Grow from startup to enterprise effortlessly</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <div className="font-semibold text-slate-900">Expert Support</div>
                    <div className="text-slate-600">Get help from our dedicated team anytime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-slate-600">Trusted by teams worldwide</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Sarah Johnson</CardTitle>
                    <CardDescription>CEO, TechCorp</CardDescription>
                  </div>
                </div>
                <CardContent className="px-0">
                  <p className="text-slate-600">
                    "This platform has transformed how we work. The efficiency gains have been remarkable, and our team loves using it every day."
                  </p>
                </CardContent>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Michael Chen</CardTitle>
                    <CardDescription>CTO, InnovateLabs</CardDescription>
                  </div>
                </div>
                <CardContent className="px-0">
                  <p className="text-slate-600">
                    "Outstanding performance and reliability. The support team is incredibly responsive and helpful. Highly recommended!"
                  </p>
                </CardContent>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Emily Rodriguez</CardTitle>
                    <CardDescription>Founder, StartupCo</CardDescription>
                  </div>
                </div>
                <CardContent className="px-0">
                  <p className="text-slate-600">
                    "We switched from our old solution and couldn't be happier. The ease of use and powerful features are unmatched."
                  </p>
                </CardContent>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of teams already using AgenticHub to transform their business
          </p>
          <Button size="lg" variant="secondary" className="gap-2">
            Start Your Free Trial <ArrowRight size={20} />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="text-blue-500" size={24} />
                <span className="text-xl font-bold text-white">AgenticHub</span>
              </div>
              <p className="text-sm">
                Building the future of intelligent business solutions.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
                <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Licenses</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-sm text-center">
            <p>&copy; 2024 AgenticHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
