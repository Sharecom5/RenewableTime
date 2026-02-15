import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const Logo = ({ className = '', isH1 = false }) => {
    const Component = isH1 ? 'h1' : 'span';
    return (
        <Link to="/" className={`flex items-center gap-2 group ${className}`}>
            <Component className="text-2xl font-bold tracking-tight">
                The Bharat<span className="text-brand-red">Mirror</span>
            </Component>
        </Link>
    );
};

Logo.propTypes = {
    className: PropTypes.string,
};

export default Logo;
