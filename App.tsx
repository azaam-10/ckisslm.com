
import React from 'react';
import MinePage from './pages/MinePage';

const App: React.FC = () => {
  // Since we are creating a 1:1 clone of the provided screenshot, 
  // we will directly render the "Mine" page which matches the UI.
  return (
    <div className="max-w-[430px] min-w-[360px] mx-auto min-h-screen relative bg-[#F8F9FB] pb-20">
      <MinePage />
    </div>
  );
};

export default App;
