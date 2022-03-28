import React from 'react';
import { withRouter, useHistory } from 'react-router-dom';
import { connect } from 'react-redux';
import T from 'prop-types';
import * as actions from 'redux/actions';
import { Button } from 'state-template';

export const SignOutButton = (props) => {
  const {
    logout,
  } = props;

  const history = useHistory();

  const signOut = () => {
    sessionStorage.removeItem('ceqa_auth');
    history.push('/');
    logout();
  };

  return (
    <Button style={{ fontSize: '100%', fontWeight: '100', color: 'white', marginBottom: '3px' }} variant={'primary'} onClick={signOut}> Sign Out</Button>
  );
};

SignOutButton.propTypes = {
  logout: T.func.isRequired,
};

export const mapDispatchToProps = (dispatch) => ({
  logout: () => dispatch(actions.getAuthSuccess({})),
});

const usingRouter = withRouter(SignOutButton);
const usingRedux = connect(null, mapDispatchToProps)(usingRouter);
export default usingRedux;
