import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <Link to={'/'} type='button' className="text-2xl font-bold hover:text-blue-200 transition">
                        ClothingStore
                    </Link>
                    <div className="flex gap-6">
                        <Link
                            type='button'
                            to={'/'}
                            className="hover:text-blue-200 transition font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            type='button'
                            to={'/admin'}
                            className="hover:text-blue-200 transition font-medium"
                        >
                            Admin
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

