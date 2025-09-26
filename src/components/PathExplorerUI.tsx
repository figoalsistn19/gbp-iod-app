
import React, { useState } from 'react';
import PathExplorationChart from './PathExplorationChart'; // Your chart component
import {
  ArrowRightIcon, // For the arrow between steps
  PencilIcon, // For the edit icon on dropdowns
  PlusCircleIcon, // For adding more steps
  FolderIcon // For the "Event name" icon
} from '@heroicons/react/20/solid'; // Assuming you have Heroicons installed

// Functional component for the Step Headers and Dropdowns
const StepHeader: React.FC<{ step: number; isStartingPoint?: boolean }> = ({ step, isStartingPoint = false }) => (
  <div className="flex items-center text-gray-600 text-sm font-medium">
    {!isStartingPoint && <ArrowRightIcon className="w-4 h-4 mr-2" />}
    <span className="mr-3">{isStartingPoint ? "STARTING POINT" : `STEP +${step}`}</span>
    <div className="flex items-center space-x-1 bg-gray-100 border border-gray-300 rounded-md px-2 py-1 cursor-pointer hover:bg-gray-200 transition-colors">
      <FolderIcon className="w-4 h-4 text-gray-500" />
      <span className="text-gray-800">{isStartingPoint ? "Event name" : "Page title and screen..."}</span>
      <PencilIcon className="w-3 h-3 text-gray-500" /> {/* Edit icon */}
      <svg className="w-4 h-4 text-gray-500 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
    </div>
  </div>
);

const PathExplorerUI: React.FC = () => {
  // State to manage how many steps are displayed
  const [numSteps, setNumSteps] = useState(3); 

  const handleAddStep = () => {
    setNumSteps(prev => prev + 1);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">User Path Exploration</h2>
      <p className="text-gray-500 mb-6">
        Visualisasi alur perjalanan pengguna melalui halaman-halaman kunci.
      </p>

      {/* Header row for the steps */}
      <div className="flex items-center space-x-4 mb-6 overflow-x-auto pb-2">
        <StepHeader step={0} isStartingPoint={true} />
        {Array.from({ length: numSteps }).map((_, index) => (
          <StepHeader key={index} step={index + 1} />
        ))}
        {/* Button to add more steps */}
        <button
          onClick={handleAddStep}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          title="Add step"
        >
          <PlusCircleIcon className="w-5 h-5 mr-1" />
          <span className="text-sm">Add step</span>
        </button>
      </div>

      {/* The actual Sankey Chart */}
      <PathExplorationChart />
    </div>
  );
};

export default PathExplorerUI;