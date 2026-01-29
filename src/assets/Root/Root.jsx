

import React from 'react';
import NaveHeater from '../../Component/NaveHeater';
import { Outlet, useNavigation } from 'react-router-dom';

const Root = () => {
  const navigation = useNavigation();
  const useLoading = Boolean(navigation.location)

  return (
    <div>
      <NaveHeater />

      {/* loader */}
    {useLoading && <span>loading....</span>}

      <div className="flex justify-center">
        <Outlet />
        {useLoading && <span className='text-center'>Loading..........</span>}
      </div>
    </div>
  );
};

export default Root;
