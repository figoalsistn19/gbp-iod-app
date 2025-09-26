// src/pages/HomePage.tsx

import type { NextPage } from 'next';
import Layout from '../components/layout/Layout';
// Import our new interactive component
import InteractiveGoogleSankey from '../components/GoogleSankeyChart';
import InteractivePathExplorer from '../components/InteractivePathExplorer';

const HomePage: NextPage = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Main Dashboard</h1>
        <p className="text-gray-600 mb-8">
          Welcome to the main page. Your content will be displayed here.
        </p>

        {/* ... your other cards ... */}

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">User Path Exploration</h2>
          {/* Render the new interactive component with filters */}
          <InteractiveGoogleSankey />
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md border border-gray-200">
          {/* Render the new interactive component */}
          <InteractivePathExplorer />
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;