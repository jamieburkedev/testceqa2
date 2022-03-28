import React, { useEffect } from 'react';
import { Page } from 'state-template';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import T from 'prop-types';
import { SettingsSharp, TouchAppSharp, LibraryBooksSharp } from '@material-ui/icons';
import { headerPadding } from '../../../utils/environment';
import LandingCard from './LandingCard';
import rules from '../rules.json';
import { calculateRole, showComponent } from '../../../utils/rendering';

export const AuthHomePageContent = (props) => {
  const {
    authSelector,
  } = props;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={headerPadding()}>
      <Page>
        {/* <h1 style={{ paddingTop: '10px', textAlign: 'center' }}>Authenticated HomePage</h1>
        {diplayUserInfo()} */}
        <div>
          {showComponent('gettingStarted', rules, calculateRole(authSelector)) && (
            <LandingCard
              icon={TouchAppSharp}
              title={'Getting Started'}
              url={'/home'}
              description={'The comprehensive documentation will guide you through the process.'}
            />
          )}
          {showComponent('projects', rules, calculateRole(authSelector)) && (
            <LandingCard
              icon={LibraryBooksSharp}
              title={'Documents'}
              url={'/home'}
              description={'This list contains all the document you have created.'}
            />
          )}
          {showComponent('admin', rules, calculateRole(authSelector)) && (
            <LandingCard
              icon={SettingsSharp}
              title={'Admin'}
              url={'/home'}
              description={'Manage access or view submitted documents.'}
            />
          )}
        </div>
      </Page>
    </div>
  );
};

AuthHomePageContent.propTypes = {
  authSelector: T.object,
};

AuthHomePageContent.defaultProps = {
  authSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  authSelector: selectors.getAuth(),
});

const usingRouter = withRouter(AuthHomePageContent);
const usingRedux = connect(mapStateToProps, null)(usingRouter);
export default usingRedux;
