import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import logo from '../../assets/logo-mark.jpg';

const Logo = ({ className = '' }) => {
    return (
        <Link to="/" className={`flex items-center gap-2 group ${className}`}>
            <img
                src={logo}
                alt="Renewable Time Logo"
                className="h-10 w-auto object-contain rounded-lg group-hover:scale-105 transition-transform"
            />
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                The Bharat<span className="text-red-600">Mirror</span>
            </span>
        </Link>
    );
};

Logo.propTypes = {
    className: PropTypes.string,
};

export default Logo;
