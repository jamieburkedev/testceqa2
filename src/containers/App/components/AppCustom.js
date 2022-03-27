import React, { useEffect } from 'react';
import Header from 'components/Header/Header';
import { Routing, Footer } from 'state-template';
import T from 'prop-types';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import { Routes } from '../../../routes';

const AppCustom = (props) => {
  const {
    authSelector, initApp, getAuthDispatch,
  } = props;

  const { AUTHENTICATION_METHOD, AUTHENTICATION_TYPES, FOOTER_LINKS, CONTACT_LINK } = window.config;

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
      <Routing routes={Routes(authSelector)} redirect={authSelector.isAuthenticated ? '/home' : '/'} />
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
