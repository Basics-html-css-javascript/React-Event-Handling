import React from 'react';

const ClickExample = () => {
  const click = 'click';

  const handleClick = () => {
    alert('Button was clicked');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-gray-900 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-purple-700 mb-6">
          React Event Handling Example
        </h1>
        <button
          onClick={handleClick}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-full transition duration-300"
        >
          Click me
        </button>
        <h2 className="mt-6 text-xl font-medium text-gray-700">
          Event: {click}
        </h2>
      </div>
    </div>
  );
};

export default ClickExample;
