import React, { useEffect } from 'react';
import { Page } from 'state-template';
import { envHomeHeader } from '../../utils/environment';

import HomeCard from './components/HomeCard';

const banner = (
  <div
    className={'headerTopPadding header-decoration hidden-print text-center section-primary'}
    style={{
      backgroundImage: 'url(/images/background-primary.jpg)',
      backgroundSize: 'cover',
    }}
  >
    <div className={'text-center'}>
      <div className={'row'}>
        <div className={'half offset-quarter'}>
          <div className={'m-b-lg'}>
            <h1 className={'display m-b'}>
              <font style={{ color: '#ffffff' }}>Welcome to the</font>
              <br />
              <font style={{ color: '#33CCFF' }}>California Environmental</font>
              <br />
              <font style={{ color: '#33CCFF' }}>Quality Act</font>
              <br />
              <font style={{ color: '#33CCFF', fontSize: '24px', paddingTop: '-20px' }}>Submission Portal</font>
            </h1>
            Protecting California&apos; environment in support of the California Environment Quality Act by
            requiring entites to submit environmental impacts to proposed projects and allowing the
            public to review before the project is approved.
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Called when component is mounted
export const HomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={envHomeHeader()}>
      {banner}

      <Page>
        <div style={{ borderStyle: 'solid', borderColor: '#CCCCCC', padding: '10px', borderWidth: '1px' }}>
          <p>
            The California Environmental Quality Act (CEQA) became law in 1970. Its purpose is to foster
            transparency and integrity in public decision-making while ensuring land use decisions take
            the full impacts of development on our natural and human environments into account. It is one of
            the most powerful environmental protection laws in the nation and was modeled after the federal
            National Environmental Policy Act.
          </p>
          <p>
            CEQA provides a process through which public agencies, the public, and project developers can
            evaluate a project, understand its environmental impacts, and develop measures to reduce these
            impacts. CEQA applies to projects that may result in a change in the environment; a full
            environmental review is only required where the project could result in a significant adverse impact.
          </p>
          <p>
            The Submission Portal allows for the submitting, approving and publishing of documents.
          </p>
        </div>

        <div style={{ paddingTop: '20px' }}>
          <div className={'row'}>
            <div className={'col-md-6'} style={{ position: 'relative', paddingBottom: '20px' }} align={'center'}>
              <HomeCard
                title={'Governor\'s Office of Planning'}
                text={'Governor\'s Office of Planning (OPR) studies future research and planning needs, fosters goal-driven collaboration, and delivers guidance.'}
                backgroundImage={'/images/environment.png'}
                backgroundImageSize={'400px 100%'}
                linkText={'Visit OPR\'s HomePage'}
                link={'http://opr.ca.gov/'}
              />
            </div>
            <div className={'col-md-6'} style={{ position: 'relative', paddingBottom: '20px' }} align={'center'}>
              <HomeCard
                title={'About CEQA'}
                text={'Want to learn more about CEQA?'}
                backgroundImage={'/images/question_mark.png'}
                backgroundImageSize={'350px 100%'}
                linkText={'I want to learn more'}
                link={'http://opr.ca.gov/ceqa/'}
              />
            </div>
          </div>
        </div>
      </Page>

    </div>
  );
};

export default HomePage;
