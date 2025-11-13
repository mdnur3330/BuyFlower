import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Nav';
import Footer from '../Component/Footer';

const MainLayout = () => {
    return (
        <div>
            <Navbar />
            <Outlet>
            </Outlet>
            <Footer />
        </div>
    );
};

export default MainLayout;