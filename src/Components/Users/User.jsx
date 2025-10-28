import React from 'react';

const User = ({user}) => {
    return (
        <div className='border-2 border-blue-500 m-2 p-2'>
            <h1>I'am users: {user.name}</h1>
        </div>
    );
};

export default User;