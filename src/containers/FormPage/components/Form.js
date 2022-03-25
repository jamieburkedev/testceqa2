import React, { useEffect } from 'react';
import { Form as ReduxForm, Button } from 'state-template';
import { withRouter, Prompt } from 'react-router-dom';
import { createStructuredSelector } from 'reselect';
import { connect } from 'react-redux';
import T from 'prop-types';
import { reset, getFormValues } from 'redux-form';
import Section1 from './formSections/Section1';
import Section2 from './formSections/Section2';

export const Form = (props) => {
  const {
    formValuesSelector,
    resetFormDispatch,
    refresh,
  } = props;

  // Forces the page to rerender as refresh is Math.random().  Fixes the issue if page already loaded, but
  // user clicks on icon in header.  If no icon in header, remove refresh as a dependency.
  useEffect(() => {
    resetFormDispatch();
    window.scrollTo(0, 0);
    // eslint-disable-next-line
  }, [refresh]);

  return (
    <ReduxForm
      form={'exampleForm'}
      onSubmit={(values) => { alert(JSON.stringify(values, null, 2)); }}
    >
      <Prompt
        when={formValuesSelector !== undefined}
        message={'You are currently editing the form. Your changes will be lost if you leave.'}
      />
      <Section1 />
      <Section2 />

      <Button
        type={'submit'}
        text={'Submit'}
        variant={'primary'}
      />
    </ReduxForm>
  )
};

Form.propTypes = {
  formValuesSelector: T.object,
  resetFormDispatch: T.func.isRequired,
}

Form.defaultProps = {
  formValuesSelector: undefined,
}

// Name all selector variables ending with "Selector".  This makes it easier to distingush between 
// selector and other variables
export const mapStateToProps = createStructuredSelector({
  formValuesSelector: getFormValues('exampleForm'),
});

// Name all dispatch variables ending with "Dispatch".  This makes it easier to distingush between 
// dispatch and other variables
export const mapDispatchToProps = (dispatch) => ({
  resetFormDispatch: () => dispatch(reset('exampleForm')),
});

const usingRouter = withRouter(Form);
const withRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default withRedux;