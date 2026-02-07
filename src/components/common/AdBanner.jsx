import React from 'react';
import clsx from 'clsx';

const AdBanner = ({ size = 'leaderboard', className }) => {
    const getDimensions = () => {
        switch (size) {
            case 'leaderboard': return 'w-[728px] h-[90px]';
            case 'rectangle': return 'w-[300px] h-[250px]';
            case 'mobile': return 'w-[320px] h-[50px]';
            case 'fluid': return 'w-full h-[100px]';
            default: return 'w-full h-auto';
        }
    };

    return (
        <div className={clsx('flex justify-center my-8', className)}>
            <div
                className={clsx(
                    'bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 text-xs font-mono uppercase tracking-widest',
                    getDimensions()
                )}
            >
                AD SPACE - {size}
            </div>
        </div>
    );
};

import PropTypes from 'prop-types';

AdBanner.propTypes = {
    size: PropTypes.oneOf(['leaderboard', 'rectangle', 'mobile', 'fluid']),
    className: PropTypes.string,
};

export default AdBanner;
