import React, { useEffect } from 'react';
import { getFormValues, isValid } from 'redux-form';
import { withRouter, useHistory } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import T from 'prop-types';
import * as actions from 'redux/actions';
import * as selectors from 'redux/selectors';
import { FieldInput, Button, Form as ReduxForm, Page } from 'state-template';
import AccountCircleSharpIcon from '@material-ui/icons/AccountCircleSharp';
import { headerPadding } from '../../utils/environment';
import signInSchema from './schema';

const SignInPage = (props) => {
  const {
    formValid,
    formValues,
    loginUserDispatch,
    authSelector,
  } = props;

  const history = useHistory();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const signIn = () => {
    const { email } = formValues;

    loginUserDispatch({ email, history });
  };

  const displayLoginError = () => {
    if (authSelector === undefined) {
      return (
        <div style={{ color: '#c93f2c', fontSize: '80%', fontWeight: '400' }}>
          Email is not registered in CEQA
        </div>
      );
    }

    return null;
  };

  return (
    <div className={headerPadding()}>
      <Page>
        <ReduxForm
          form={'signIn'}
          onSubmit={signIn}
        >
          <div style={{ backgroundColor: '#f7f7f7', borderRadius: '10px', margin: '2vh auto', width: '50%', paddingLeft: '10px', paddingRight: '10px', paddingTop: '1px', paddingBottom: '7px' }} className={'shadow'}>
            <h1 style={{ textAlign: 'center' }}>
              Welcome to
              <br />
              CEQA Submit
            </h1>
            <div align={'center'}>
              <AccountCircleSharpIcon
                style={{ fontSize: 90, color: 'lightgrey' }}
              />
            </div>
            <div style={{ paddingBottom: '10px', paddingTop: '10px' }}>
              To log in, you will need a key emailed to you.
            </div>
            <FieldInput
              {...signInSchema.email}
            />
            {displayLoginError()}
            <div style={{ textAlign: 'right' }}>
              <Button
                className={'btn-custom-teal-outline'}
                type={'submit'}
                disabled={!formValid}
              >
                Request Key
              </Button>
            </div>
            <hr />
            New user?
            {' '}
            <a href={'/'}>Create an account</a>
            .
          </div>
        </ReduxForm>
      </Page>
    </div>
  );
};

SignInPage.propTypes = {
  formValid: T.bool,
  formValues: T.object,
  loginUserDispatch: T.func.isRequired,
  authSelector: T.object,
};

SignInPage.defaultProps = {
  formValid: false,
  formValues: {},
  authSelector: undefined,
};

export const mapStateToProps = createStructuredSelector({
  formValues: getFormValues('signIn'),
  formValid: isValid('signIn'),
  authSelector: selectors.getAuth(),
});

export const mapDispatchToProps = (dispatch) => ({
  loginUserDispatch: (data) => dispatch(actions.loginUser(data)),
});

const usingRouter = withRouter(SignInPage);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
