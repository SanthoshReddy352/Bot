import React from "react";
import { MessageSquare, FileText, Bell, LayoutDashboard } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-blue-200">
      <div className="max-w-7xl mx-auto py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* About Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold text-blue-800 mb-3 sm:mb-4 flex items-center justify-center sm:justify-start gap-2">
              <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
              About Us
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              AI-powered platform helping citizens discover and apply for government schemes through multilingual chat interface.
            </p>
          </div>

          {/* Features Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold text-blue-800 mb-3 sm:mb-4 flex items-center justify-center sm:justify-start gap-2">
              <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
              Features
            </h3>
            <ul className="text-sm sm:text-base text-gray-600 space-y-1 sm:space-y-2">
              <li>7 Indian Languages</li>
              <li>OCR Document Processing</li>
              <li>Smart Recommendations</li>
              <li>Auto-fill Applications</li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold text-blue-800 mb-3 sm:mb-4 flex items-center justify-center sm:justify-start gap-2">
              <LayoutDashboard className="h-4 w-4 sm:h-5 sm:w-5" />
              Quick Links
            </h3>
            <ul className="text-sm sm:text-base text-gray-600 space-y-1 sm:space-y-2">
              <li>Chat Assistant</li>
              <li>Dashboard</li>
              <li>Application History</li>
              <li>Notifications</li>
            </ul>
          </div>

          {/* Support Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold text-blue-800 mb-3 sm:mb-4 flex items-center justify-center sm:justify-start gap-2">
              <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
              Support
            </h3>
            <div className="text-sm sm:text-base text-gray-600 space-y-1 sm:space-y-2">
              <p>Available 24/7</p>
              <p>Multi-language Support</p>
              <p>Secure & Private</p>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-blue-200 text-center">
          <p className="text-xs sm:text-sm text-gray-600">
            {currentYear} AI Scheme Assistant
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
