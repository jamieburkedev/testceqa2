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
    url,
    deleteAttachment,
  } = props;

  return (
    <ButtonRow>
      <LinkButton
        className={'btn-sm btn-custom-teal-outline'}
        text={'View'}
        href={url}
      />

      <Button
        className={'btn-sm btn-custom-red-outline'}
        onClick={deleteAttachment}
      >
        Delete
      </Button>
    </ButtonRow>
  );
};

export const DocumentAttachmentsEditDialog = (props) => {
  const {
    details,
    display,
    closeDialog,
    documentAttachmentsSelector,
    documentAttachmentsDispatch,
    openAddDocumentAttachmentsDialog,
  } = props;

  const [open, setOpen] = useState(false);

  useEffect(() => {
    documentAttachmentsDispatch({ projectId: details.project.id, documentId: details.id });
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  const handleClose = () => {
    setOpen(false);
    closeDialog('documentAttachmentsEditDialog');
  };

  const deleteAttachment = (doc) => {
    // eslint-disable-next-line no-console
    console.log('Will call saga to delete attachment', doc);
  };

  const formatRecords = () => {
    const formattedRecords = [];

    documentAttachmentsSelector.forEach((doc) => {
      const formattedRecord = doc;

      formattedRecord.actions = <Actions url={doc.url} deleteAttachment={() => deleteAttachment(doc)} />;

      // <LinkButton className={'btn-sm btn-custom-blue-outline'} text={'View'} href={doc.url} />;
      formattedRecords.push(formattedRecord);
    });

    return formattedRecords;
  };

  const renderTable = () => (
    <div className={'table-disable-highlight'} style={{ paddingTop: '20px' }}>
      <Table
        // title={'Attachments'}
        data-test={'results-table'}
        data={formatRecords()}
        columns={[
          // { dataField: 'id', hidden: true, text: '' },
          { dataField: 'name', text: 'Name', sort: true },
          { dataField: 'category', text: 'Category', sort: true },
          { dataField: 'submitter', text: 'Submitter', sort: true },
          { dataField: 'dateSubmitted', text: 'Date Submitted', sort: true },
          { dataField: 'size', text: 'Size', sort: true },
          { dataField: 'actions', text: 'Actions' },
        ]}
      />
    </div>
  );

  if (documentAttachmentsSelector === null) {
    return (
      <>
        LoadingIndicator...
      </>
    );
  }

  return (
    <ReduxForm
      form={'documentAttachmentsEditDialog'}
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
              <h1>Attachments</h1>
            </Grid>
          </Grid>
          <Button
            className={'btn-custom-teal-outline'}
            onClick={openAddDocumentAttachmentsDialog}
            iconProps={{ name: 'plus-line' }}
          >
            Add Attachment
          </Button>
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
  url: T.string.isRequired,
  deleteAttachment: T.func.isRequired,
};

Actions.defaultProps = {

};

DocumentAttachmentsEditDialog.propTypes = {
  details: T.object.isRequired,
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  documentAttachmentsSelector: T.array,
  documentAttachmentsDispatch: T.func.isRequired,
  openAddDocumentAttachmentsDialog: T.func.isRequired,
};

DocumentAttachmentsEditDialog.defaultProps = {
  documentAttachmentsSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  documentAttachmentsSelector: selectors.getDocumentAttachments(),
});

export const mapDispatchToProps = (dispatch) => ({
  updateField: (form, field, newValue) => dispatch(change(form, field, newValue)),
  documentAttachmentsDispatch: (params) => dispatch(actions.getDocumentAttachments(params)),
});

const usingRouter = withRouter(DocumentAttachmentsEditDialog);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
