
import { useNavigate } from 'react-router';
import App from '../App/App';
import { Suspense } from 'react';
import Loading from '../../components/Loading';


const Apps = ({homeAppsData}) => {
    const navigate = useNavigate();

    return (
        <div className='bg-gray-100 space-y-10'>
            <div className='text-center pt-20'>
                <h1 className='text-4xl font-bold mb-5'>Trending Apps</h1>
                <p>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <Suspense fallback={<Loading></Loading>}>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-4 '>
                    {
                    homeAppsData.slice(0, 8).map(singleApp => <App 
                    key={singleApp.id}
                    singleApp={singleApp}
                    ></App>)
                }
                </div>
            </Suspense>
            <div className='pb-14'>
                <button 
                    onClick={() => navigate('/apps')}
                    className='text-white border-none bg-gradient-to-r from-[#632EE3] to-[#9F62F2] px-6 py-2 rounded block mx-auto'>
                    Show All
                </button>
            </div>
        </div>
    );
};

export default Apps;