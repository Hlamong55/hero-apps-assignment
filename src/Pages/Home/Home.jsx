import React from 'react';
import Banner from '../../components/Banner/Banner';
import { useLoaderData } from 'react-router';
import Apps from '../Apps/Apps';

const Home = () => {
    const homeAppsData = useLoaderData();
    // console.log(homeAppsData);

    return (
        <div>
            <Banner></Banner>
            <Apps homeAppsData={homeAppsData}></Apps>
        </div>
    );
};

export default Home;