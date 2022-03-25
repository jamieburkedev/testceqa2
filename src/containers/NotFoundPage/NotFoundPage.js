import React, { useEffect } from 'react';
import { Page } from 'state-template';
import { headerPadding } from '../../utils/environment';


const NotFoundPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={headerPadding()}>
      <Page>
        <div className={'centered'}>
          <div style={{ fontSize: '60px', fontStyle: 'bold' }} >404</div>
          <img alt={'Opps'} style={{ height: '150px', width: '150px', marginBottom: '20px' }} src={'images/404.png'} />
          <div style={{ fontSize: '20px' }}>
            Sorry, the page you requested cannot be found
          </div>
        </div>
      </Page>

    </div >
  );
};


export default NotFoundPage;
