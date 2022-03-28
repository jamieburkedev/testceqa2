import React, { useEffect } from 'react';
import { Page } from 'state-template';
import { headerPadding } from '../../utils/environment';

const HelpPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (

    <div className={headerPadding()}>
      <Page title={'Help'}>
        <ul>
          <li>
            Lorem ipsum dolor sit amet, conse
          </li>
          <li>
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Nullam feugiat,
          </li>
        </ul>
      </Page>
    </div>
  );
};

export default HelpPage;
