import React, { useEffect, useState } from 'react'
import VideoCard from '../components/VideoCard'
import axiosInstance from '../lib/axiosInstance';

const Video = () => {

  const [data, setData] = useState([]);

  useEffect(() => {
    axiosInstance.get("https://gist.githubusercontent.com/poudyalanil/ca84582cbeb4fc123a13290a586da925/raw/14a27bd0bcd0cd323b35ad79cf3b493dddf6216b/videos.json")
      .then(response => {
        console.log(response.data);
        const datas = response.data;
        setData(datas);
      })
      .catch(error => {
        console.error("Error fetching video data:", error);
      });
  }, []);

  return (
    <div className='flex flex-col items-center p-6 '>
      <h1 className='text-3xl font-bold'>Video and Live Resources</h1>
      <p className='mt-4 text-lg'>Explore our collection of video tutorials and live sessions.</p>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 mt-6'>
        {data.map((data, index) => (
          <VideoCard key={index} data={data} />
        ))}
      </div>
    </div>
  )
}

export default Video