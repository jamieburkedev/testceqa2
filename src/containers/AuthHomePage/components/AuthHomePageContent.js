import React, { useEffect } from 'react';
import { Page } from 'state-template';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import T from 'prop-types';
import { SettingsSharp, TouchAppSharp, LibraryBooksSharp } from '@material-ui/icons';
import { headerPadding } from '../../../utils/environment';
import LandingCard from './LandingCard';
import Broadcasts from './Broadcasts';
import rules from '../rules.json';
import { calculateRole, showComponent } from '../../../utils/rendering';

export const AuthHomePageContent = (props) => {
  const {
    authSelector,
    broadcastsSelector,
    broadcastsDispatch,
  } = props;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    broadcastsDispatch();
    window.scrollTo(0, 0);
  }, [broadcastsDispatch]);

  function getBroadcasts() {
    const array = [];
    if (broadcastsSelector) {
      broadcastsSelector.forEach((broadcast) => {
        if (sessionStorage.getItem(`broadcast_${broadcast.id}`) !== 'acknowledged') {
          array.push(<Broadcasts key={broadcast.id} broadcast={broadcast} />);
        }
      });
      return array;
    }
    return null;
  }

  return (
    <div className={headerPadding()}>
      <Page>
        {getBroadcasts()}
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
              url={'/documents'}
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
  broadcastsSelector: T.array,
  broadcastsDispatch: T.func.isRequired,
};

AuthHomePageContent.defaultProps = {
  authSelector: null,
  broadcastsSelector: [],
};

export const mapStateToProps = createStructuredSelector({
  authSelector: selectors.getAuth(),
  broadcastsSelector: selectors.getBroadcasts(),
});

export const mapDispatchToProps = (dispatch) => ({
  broadcastsDispatch: () => dispatch(actions.getBroadcasts()),
});

const usingRouter = withRouter(AuthHomePageContent);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
