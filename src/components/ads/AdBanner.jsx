import React from 'react';
import PropTypes from 'prop-types';

const AdBanner = ({ size = 'rectangle', className = '' }) => {
    const getSizeClasses = () => {
        switch (size) {
            case 'leaderboard': return 'h-[90px] w-full max-w-[728px]';
            case 'rectangle': return 'h-[250px] w-[300px]';
            case 'fluid': return 'h-[250px] w-full';
            default: return 'h-[250px] w-[300px]';
        }
    };

    return (
        <div className={`bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 text-xs uppercase tracking-widest font-bold ${getSizeClasses()} ${className} rounded-lg mx-auto`}>
            Ad Space - {size}
        </div>
    );
};

AdBanner.propTypes = {
    size: PropTypes.oneOf(['leaderboard', 'rectangle', 'fluid']),
    className: PropTypes.string
};

export default AdBanner;
