import React from 'react';
import { useNavigate } from 'react-router';

const ErrorPage = () => {

    const navigate = useNavigate ();

    return (
        <div className='flex flex-col items-center space-y-8 mt-24'>
            <div>
                <img src="/src/assets/error-404.png" alt="" />
            </div>
            <div className='text-center space-y-5'>
                <h1 className='text-5xl font-bold'>Oops, page not found!</h1>
                <p className='text-[#627382]'>The page you are looking for is not available.</p>
                 <button onClick={() => navigate(-1)} className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-none px-8">Go Back!</button>
            </div>
            
        </div>
    );
};

export default ErrorPage;