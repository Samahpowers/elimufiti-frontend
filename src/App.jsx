import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import HeroSection from './components/Home/HeroSection';
import EducationLevels from './components/Home/EducationLevels';
import SubscriptionCTA from './components/Home/SubscriptionCTA';
import ResourceFilters from './components/Resources/ResourceFilters';
import ResourceGrid from './components/Resources/ResourceGrid';
import StaffDashboard from './components/Staff/StaffDashboard';
import AdminDashboard from './components/Admin/AdminDashboard';
import LoginModal from './components/Auth/LoginModal';
import SubscriptionModal from './components/Subscription/SubscriptionModal';
import DownloadModal from './components/Resources/DownloadModal';
import UserProfile from './components/User/UserProfile';
import { EDUCATION_LEVELS } from './types';
import axios from 'axios';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [user, setUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Resource filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

const [mockResources, setMockResources] = useState([]);
const [loadingResources, setLoadingResources] = useState(false);
const [errorResources, setErrorResources] = useState(null);
  // Mock resources data
useEffect(() => {
  const fetchResources = async () => {
    try {
      setLoadingResources(true);
      const response = await axios.get('http://localhost:5000/api/resources');
      setMockResources(response.data);
      console.log(response.data);
      setLoadingResources(false);
    } catch (error) {
      setErrorResources(error.message || 'Error fetching resources');
      setLoadingResources(false);
    }
  };

  fetchResources();
}, []);

  // Filter resources based on all criteria
  const filteredResources = mockResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = !selectedGrade || resource.grade === selectedGrade;
    const matchesSubject = !selectedSubject || resource.subject === selectedSubject;
    const matchesYear = !selectedYear || resource.year === selectedYear;
    const matchesTerm = !selectedTerm || resource.term === selectedTerm;
    const matchesType = !selectedType || resource.resource_type === selectedType;
    const matchesLevel = !selectedLevel || EDUCATION_LEVELS[selectedLevel]?.grades.includes(resource.grade);

    return matchesSearch && matchesGrade && matchesSubject && matchesYear && matchesTerm && matchesType && matchesLevel;
  });

  // Navigation handler
  const handleNavigate = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  // Education level selection handler
  const handleLevelSelect = (level) => {
    setSelectedLevel(level);
    setCurrentPage('resources');
  };

  // Login handler
  const handleLogin = (email, password) => {
    // Mock login - determine role based on email
    let role = 'student';
    if (email.includes('admin')) role = 'admin';
    else if (email.includes('staff')) role = 'staff';

    const mockUser = {
      id: '1',
      email,
      fullName: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      role,
      subscription: role === 'admin' || role === 'staff' ? 'premium' : 'free',
      schoolName: 'Sample School',
      createdAt: new Date().toISOString(),
      downloadCount: Math.floor(Math.random() * 100)
    };

    setUser(mockUser);
    setShowLoginModal(false);

    // Navigate based on role
    if (role === 'admin') {
      setCurrentPage('admin');
    } else if (role === 'staff') {
      setCurrentPage('staff');
    }
  };

  // Signup handler
  const handleSignup = (userData) => {
    const newUser = {
      id: Date.now().toString(),
      email: userData.email,
      fullName: userData.fullName,
      role: userData.role,
      subscription: 'free',
      schoolName: userData.schoolName,
      createdAt: new Date().toISOString(),
      downloadCount: 0
    };

    setUser(newUser);
    setShowLoginModal(false);
  };

  // Logout handler
  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  // Download handler
  const handleDownload = (resource) => {
    setSelectedResource(resource);
    setShowDownloadModal(true);
  };

  // Actual download handler
  const handleActualDownload = (resource, files) => {
    // Mock download - in real app, this would trigger actual file downloads
    console.log('Downloading:', resource.title);
    if (files && files.length > 0) {
      files.forEach((file, index) => {
        setTimeout(() => {
          console.log(`Downloaded: ${file.name}`);
        }, index * 500);
      });
    }
    alert(`Downloaded: ${resource.title}`);
  };

  // Subscribe handler
  const handleSubscribe = (plan) => {
    if (user) {
      const updatedUser = { ...user, subscription: plan };
      setUser(updatedUser);
      setShowSubscriptionModal(false);
      setTimeout(() => {
        alert(`Successfully subscribed to ${plan} plan!`);
      }, 500);
    }
  };

  // Payment initiation handler (Mock M-Pesa)
  const handlePaymentInitiate = async (phoneNumber, amount, planId) => {
    console.log('Payment initiated:', { phoneNumber, amount, planId });
    
    // Mock payment processing
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate 90% success rate
        resolve(Math.random() > 0.1);
      }, 3000);
    });
  };

  // Profile update handler
  const handleUpdateProfile = (userData) => {
    if (user) {
      setUser({ ...user, ...userData });
      alert('Profile updated successfully!');
    }
  };

  // Listen for subscription events from hero section
  useEffect(() => {
    const handleShowSubscription = () => {
      setShowSubscriptionModal(true);
    };

    window.addEventListener('showSubscription', handleShowSubscription);

    return () => {
      window.removeEventListener('showSubscription', handleShowSubscription);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
        onNavigate={handleNavigate}
        onShowProfile={() => setCurrentPage('profile')}
      />

      <main>
        {currentPage === 'home' && (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <EducationLevels onLevelSelect={handleLevelSelect} />
            <SubscriptionCTA onShowSubscription={() => setShowSubscriptionModal(true)} />
          </>
        )}

        {currentPage === 'resources' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Educational Resources
                {selectedLevel && (
                  <span className="text-blue-600">
                    {' - ' + EDUCATION_LEVELS[selectedLevel].name}
                  </span>
                )}
              </h1>
              <p className="text-gray-600">
                Discover CBC-aligned teaching and learning materials for all education levels
              </p>
            </div>

            <ResourceFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedGrade={selectedGrade}
              onGradeChange={setSelectedGrade}
              selectedSubject={selectedSubject}
              onSubjectChange={setSelectedSubject}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
              selectedTerm={selectedTerm}
              onTermChange={setSelectedTerm}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
            />

          {loadingResources && <p>Loading resources...</p>}
          {errorResources && <p className="text-red-500">{errorResources}</p>}
          {!loadingResources && !errorResources && (
            <ResourceGrid resources={filteredResources} onDownload={handleDownload} />
          )}

          </div>
        )}

        {currentPage === 'subscription' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Choose Your Subscription Plan
              </h1>
              <p className="text-xl text-gray-600">
                Get unlimited access to premium CBC-aligned educational resources
              </p>
            </div>
            <div className="text-center">
              <button
                onClick={() => setShowSubscriptionModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg"
              >
                View All Plans & Subscribe
              </button>
            </div>
          </div>
        )}

        {currentPage === 'staff' && user?.role === 'staff' && (
          <StaffDashboard />
        )}

        {currentPage === 'admin' && user?.role === 'admin' && (
          <AdminDashboard />
        )}

        {currentPage === 'profile' && user && (
          <UserProfile 
            user={user}
            onUpdateProfile={handleUpdateProfile}
            onManageSubscription={() => setShowSubscriptionModal(true)}
          />
        )}

        {/* Unauthorized access */}
        {((currentPage === 'staff' && user?.role !== 'staff') || 
          (currentPage === 'admin' && user?.role !== 'admin') ||
          (currentPage === 'profile' && !user)) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
            <p className="text-gray-600 mb-6">You don't have permission to access this page.</p>
            <p className="text-gray-500 mb-6">
              {currentPage === 'staff' && 'Please log in with a staff account to access the Staff Dashboard.'}
              {currentPage === 'admin' && 'Please log in with an admin account to access the Admin Dashboard.'}
              {currentPage === 'profile' && 'Please log in to access your profile.'}
            </p>
            <button
              onClick={() => setCurrentPage('home')}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Return Home
            </button>
            {!user && (
              <button
                onClick={() => setShowLoginModal(true)}
                className="ml-4 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Login
              </button>
            )}
          </div>
        )}
      </main>

      <Footer />

      {showLoginModal && (
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
          onSignup={handleSignup}
        />
      )}

      {showSubscriptionModal && (
        <SubscriptionModal
          isOpen={showSubscriptionModal}
          onClose={() => setShowSubscriptionModal(false)}
          user={user}
          onSubscribe={handleSubscribe}
          onPaymentInitiate={handlePaymentInitiate}
        />
      )}

      {showDownloadModal && (
        <DownloadModal
          isOpen={showDownloadModal}
          onClose={() => setShowDownloadModal(false)}
          resource={selectedResource}
          user={user}
          onDownload={handleActualDownload}
          onSubscribe={() => {
            setShowDownloadModal(false);
            setShowSubscriptionModal(true);
          }}
        />
      )}
    </div>
  );
}

export default App;