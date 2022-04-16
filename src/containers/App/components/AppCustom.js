import React, { useEffect } from 'react';
import Header from 'components/Header/Header';
import { Routing, Footer } from 'state-template';
import T from 'prop-types';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import { useHistory } from 'react-router-dom';
import { Routes } from '../../../routes';

const AppCustom = (props) => {
  const {
    authSelector, initApp, getAuthDispatch,
  } = props;

  const { AUTHENTICATION_METHOD, AUTHENTICATION_TYPES, FOOTER_LINKS, CONTACT_LINK, AUTH_PAGES } = window.config;

  const CustomRouting = () => {
    const auth = JSON.parse(sessionStorage.getItem('ceqa_auth'));
    const history = useHistory();
    let authLocation = null;
    let notFound = true;

    if (auth && auth.isAuthenticated) {
      // We don't know which project and document is being shown
      if (history.location.pathname.includes('/documents/details')) {
        const numberOfSlash = (history.location.pathname.match(/\//g) || []).length;
        const lastCharacter = history.location.pathname.slice(-1);

        if (numberOfSlash === 4) {
          if (history.location.pathname.endsWith('/')) {
            notFound = true;
          } else {
            notFound = false;
          }
        } else if (numberOfSlash === 5) {
          if (lastCharacter === '/') {
            notFound = false;
          }
        }
      } else
      if (AUTH_PAGES.find((page) => page === history.location.pathname)) {
        notFound = false;
      }

      if (notFound) {
        authLocation = '/not-found';
      } else {
        authLocation = history.location.pathname;
      }

      return (
        <Routing routes={Routes(authSelector)} redirect={authLocation} />
      );
    }

    return (
      <Routing routes={Routes(authSelector)} redirect={'/not-found'} />
    );
  };

  useEffect(() => {
    if (!authSelector) {
      getAuthDispatch({});
    } else {
      const authenticationMode = AUTHENTICATION_TYPES.CUSTOM;
      initApp({ authenticationMode });
    }
    // eslint-disable-next-line
    }, []);

  return (
    <>
      <Header
        authenticationMode={AUTHENTICATION_METHOD}
        isAuthenticated={authSelector.isAuthenticated}
      />
      <CustomRouting />
      <Footer footerLinks={FOOTER_LINKS} contactLink={CONTACT_LINK} />
    </>
  );
};

AppCustom.propTypes = {
  /** App initialization */
  initApp: T.func.isRequired,
  /** user authentication information */
  authSelector: T.object,
  getAuthDispatch: T.func.isRequired,
};

AppCustom.defaultProps = {
  authSelector: {},
};

export const mapStateToProps = createStructuredSelector({
  authSelector: selectors.getAuth(),
});

export const mapDispatchToProps = (dispatch) => ({
  initApp: (msal) => dispatch(actions.initApp(msal)),
  getAuthDispatch: (input) => dispatch(actions.getAuth(input)),
  login: () => dispatch(actions.loginUser()),
  logout: () => dispatch(actions.logoutUser()),
});

const usingRedux = connect(mapStateToProps, mapDispatchToProps)(AppCustom);
export default usingRedux;
