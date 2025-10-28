import React from 'react';
import Header from '../Header/Header';
import Aside from '../Left-side/Aside';
import { NavLink, Outlet } from 'react-router';
import Footer from '../Footer/Footer';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <NavLink className='mr-5 btn' to={'/'}>Home</NavLink>
            <NavLink className='mr-5 btn' to={'about'}>About</NavLink>
            <NavLink className='mr-5 btn' to={'mobail'}>Mobail</NavLink>
            <NavLink className='mr-5 btn' to={'setting'}>Setting</NavLink>
            <NavLink className='mr-5 btn' to={'laptop'}>Laptop</NavLink>
            <NavLink className='mr-5 btn' to={'users'}>Users</NavLink>

            <div className='flex gap-5'>
                <Aside></Aside>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;