import React, { useEffect, useState } from 'react';
import T from 'prop-types';
import { FieldInput, FieldReactSelect, Button, ButtonRow, Form as ReduxForm } from 'state-template';
import { Dialog, DialogContent } from '@material-ui/core';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
// import * as actions from 'redux/actions';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { Grid } from '@mui/material';
import schema from './schema';

export const DocumentContactDialog = (props) => {
  const {
    type,
    display,
    closeDialog,
    editDocumentContactSelector,
    statesSelector,
  } = props;

  const { contact } = schema;
  const [open, setOpen] = useState(false);

  const initialValues = {};

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  const handleClose = () => {
    setOpen(false);
    closeDialog();
  };

  const deleteContact = () => {
    // eslint-disable-next-line no-console
    console.log('call saga() to delete contact', editDocumentContactSelector);
  };

  if (type === 'EDIT_CONTACT') {
    if (editDocumentContactSelector) {
      initialValues.fullName = editDocumentContactSelector.fullName;
      initialValues.phone = editDocumentContactSelector.phone;
      initialValues.email = editDocumentContactSelector.email;
      initialValues.authority = editDocumentContactSelector.authority;
      initialValues.address1 = editDocumentContactSelector.address1;
      initialValues.address2 = editDocumentContactSelector.address2;
      initialValues.city = editDocumentContactSelector.city;
      initialValues.zipCode = editDocumentContactSelector.zipCode;
      initialValues.state = { value: editDocumentContactSelector.state.id, label: editDocumentContactSelector.state.name };
    }
  }

  const submit = () => {
    // eslint-disable-next-line no-console
    console.log('call saga to update contact', editDocumentContactSelector);
  };

  const renderButtons = () => {
    if (type === 'EDIT_CONTACT') {
      return (
        <ButtonRow style={{ textAlign: 'right' }}>
          <Button
            className={'btn-custom-red-outline'}
            onClick={deleteContact}
          >
            Delete
          </Button>
          <Button
            className={'btn-custom-teal-outline'}
            onClick={handleClose}
            name={'close'}
            style={{ marginRight: '5px' }}
          >
            Close
          </Button>
          <Button
            type={'submit'}
            className={'btn-custom-teal-outline'}
          >
            Update
          </Button>
        </ButtonRow>
      );
    }

    return (
      <ButtonRow style={{ textAlign: 'right' }}>
        <Button
          className={'btn-custom-teal-outline'}
          onClick={handleClose}
          name={'close'}
          style={{ marginRight: '5px' }}
        >
          Cancel
        </Button>
        <Button
          type={'submit'}
          className={'btn-custom-teal-outline'}
        >
          Add
        </Button>
      </ButtonRow>
    );
  };

  return (
    <Dialog
      open={open}
      maxWidth={'lg'}
      style={{ zIndex: 3000 }}
      fullWidth
      id={'dialogId'}
    >
      <ReduxForm
        form={'documentContactDialog'}
        onSubmit={submit}
        initialValues={initialValues}
      >
        <DialogContent dividers>
          <Grid container direction={'row'} alignItems={'center'} style={{ marginTop: '-30px' }}>
            <Grid item>
              <InfoSharpIcon
                style={{ fontSize: 70, paddingRight: '10px', color: '#d3d3d3' }}
              />
            </Grid>
            <Grid item>
              {type === 'EDIT_CONTACT' ? <h1>Edit Contact</h1> : <h1>Add Contact</h1>}
            </Grid>
          </Grid>

          <div className={'row'}>
            <div className={'col-md-12'}>
              <FieldInput
                {...contact.fullName}
              />
            </div>
          </div>
          <div className={'row'}>
            <div className={'col-md-4'}>
              <FieldInput
                {...contact.phone}
              />
            </div>
            <div className={'col-md-4'}>
              <FieldInput
                {...contact.email}
              />
            </div>
            <div className={'col-md-4'}>
              <FieldInput
                {...contact.authority}
              />
            </div>
          </div>
          <div className={'row'}>
            <div className={'col-md-12'}>
              <FieldInput
                {...contact.address1}
              />
            </div>
          </div>
          <div className={'row'}>
            <div className={'col-md-12'}>
              <FieldInput
                {...contact.address2}
              />
            </div>
          </div>
          <div className={'row'}>
            <div className={'col-md-4'}>
              <FieldInput
                {...contact.city}
              />
            </div>
            <div className={'col-md-4'}>
              <FieldReactSelect
                {...contact.state}
                options={statesSelector}
                menuPlacement={'top'}
                styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
              />
            </div>
            <div className={'col-md-4'}>
              <FieldInput
                {...contact.zipCode}
              />
            </div>
          </div>
          {renderButtons()}
        </DialogContent>
      </ReduxForm>
    </Dialog>
  );
};

DocumentContactDialog.propTypes = {
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  type: T.string.isRequired,
  editDocumentContactSelector: T.object,
  statesSelector: T.array,
};

DocumentContactDialog.defaultProps = {
  editDocumentContactSelector: null,
  statesSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  editDocumentContactSelector: selectors.getEditDocumentContact(),
  statesSelector: selectors.getStates(),
});

const usingRouter = withRouter(DocumentContactDialog);
const usingRedux = connect(mapStateToProps, null)(usingRouter);
export default usingRedux;
