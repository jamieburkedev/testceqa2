import React, { useEffect, useState } from 'react';
import T from 'prop-types';
import { Table, LinkButton, Button, ButtonRow, Form as ReduxForm } from 'state-template';
import { Dialog, DialogContent } from '@material-ui/core';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { Grid } from '@mui/material';
import { change } from 'redux-form';

const Actions = (props) => {
  const {
    deleteContact,
  } = props;

  return (
    <ButtonRow>
      <LinkButton
        className={'btn-sm btn-custom-teal-outline'}
        text={'View'}
        // href={url}
      />

      <Button
        className={'btn-sm btn-custom-red-outline'}
        onClick={deleteContact}
      >
        Delete
      </Button>
    </ButtonRow>
  );
};

export const DocumentContactsEditDialog = (props) => {
  const {
    details,
    display,
    closeDialog,
    documentContactsSelector,
    documentContactsDispatch,
    // openAddDocumentContactsDialog,
  } = props;

  const [open, setOpen] = useState(false);

  useEffect(() => {
    documentContactsDispatch({ projectId: details.project.id, documentId: details.id });
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  const handleClose = () => {
    setOpen(false);
    closeDialog('documentContactsEditDialog');
  };

  const deleteContact = (doc) => {
    // eslint-disable-next-line no-console
    console.log('Will call saga to delete contact', doc);
  };

  const formatRecords = () => {
    const formattedRecords = [];

    documentContactsSelector.forEach((doc) => {
      const formattedRecord = doc;

      formattedRecord.actions = <Actions url={doc.url} deleteContact={() => deleteContact(doc)} />;

      // <LinkButton className={'btn-sm btn-custom-blue-outline'} text={'View'} href={doc.url} />;
      formattedRecords.push(formattedRecord);
    });

    return formattedRecords;
  };

  const renderTable = () => (
    <div className={'table-disable-highlight'} style={{ paddingTop: '20px' }}>
      <Table
        // title={'Contacts'}
        data-test={'results-table'}
        data={formatRecords()}
        columns={[
          { dataField: 'id', hidden: true, text: '' },
          { dataField: 'fullName', text: 'Full Name', sort: true },
          { dataField: 'email', text: 'Email', sort: true },
          { dataField: 'phone', text: 'Phone', sort: true },
          { dataField: 'authority', text: 'Authority', sort: true },
          { dataField: 'actions', text: 'Actions' },
        ]}
      />
    </div>
  );

  if (documentContactsSelector === null) {
    return (
      null
    );
  }

  return (
    <ReduxForm
      form={'documentContactsEditDialog'}
      onSubmit={'submit'}
    >
      <Dialog
        open={open}
        maxWidth={'lg'}
        style={{ zIndex: 3000 }}
        fullWidth
        id={'dialogId'}
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <DialogContent dividers>
          <Grid container direction={'row'} alignItems={'center'} style={{ marginTop: '-30px' }}>
            <Grid item>
              <InfoSharpIcon
                style={{ fontSize: 70, paddingRight: '10px', color: '#d3d3d3' }}
              />
            </Grid>
            <Grid item>
              <h1>Contacts</h1>
            </Grid>
          </Grid>
          {/* <Button
            className={'btn-custom-teal-outline'}
            onClick={openAddDocumentContactsDialog}
            iconProps={{ name: 'plus-line' }}
          >
            Add Contact
          </Button> */}
          {renderTable()}
          <ButtonRow style={{ textAlign: 'right' }}>
            <Button
              className={'btn-custom-teal-outline'}
              onClick={handleClose}
              name={'close'}
              style={{ marginRight: '5px' }}
            >
              Close
            </Button>
          </ButtonRow>

        </DialogContent>

      </Dialog>

    </ReduxForm>
  );
};

Actions.propTypes = {
  deleteContact: T.func.isRequired,
};

Actions.defaultProps = {

};

DocumentContactsEditDialog.propTypes = {
  details: T.object.isRequired,
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  documentContactsSelector: T.array,
  documentContactsDispatch: T.func.isRequired,
  // openAddDocumentContactsDialog: T.func.isRequired,
};

DocumentContactsEditDialog.defaultProps = {
  documentContactsSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  documentContactsSelector: selectors.getDocumentContacts(),
});

export const mapDispatchToProps = (dispatch) => ({
  updateField: (form, field, newValue) => dispatch(change(form, field, newValue)),
  documentContactsDispatch: (params) => dispatch(actions.getDocumentContacts(params)),
});

const usingRouter = withRouter(DocumentContactsEditDialog);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
