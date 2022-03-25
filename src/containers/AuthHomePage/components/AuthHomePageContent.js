import React, { useEffect } from 'react';
import { Page } from 'state-template';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import { headerPadding } from '../../../utils/environment';

export const AuthHomePageContent = (props) => {
  const {
    authSelector,
  } = props;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const diplayUserInfo = () => {
    if (authSelector) {
      return (
        <p>
          <strong>Given Name: </strong>
          {authSelector.givenName}
          <br />
          <strong>Surname: </strong>
          {authSelector.surname}
          <br />
          <strong>Display Name: </strong>
          {authSelector.displayName}
          <br />
          <strong>Mail: </strong>
          {authSelector.mail}
          <br />
          <strong>Job Title: </strong>
          {authSelector.jobTitle}
        </p>

      );
    }
  };

  return (
    <div className={headerPadding()}>
      <Page>
        <h1 style={{ paddingTop: '10px', textAlign: 'center' }}>Authenticated HomePage</h1>
        {diplayUserInfo()}
      </Page>
    </div>
  );
};

export const mapStateToProps = createStructuredSelector({
  authSelector: selectors.getAuth(),
});

const usingRouter = withRouter(AuthHomePageContent);
const usingRedux = connect(mapStateToProps, null)(usingRouter);
export default usingRedux;
