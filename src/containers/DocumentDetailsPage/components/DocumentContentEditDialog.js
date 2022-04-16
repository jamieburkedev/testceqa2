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

// Created Actions as a Component because we are returning html
const Actions = (props) => {
  const {
    leftButtonText,
    leftButtonUrl,
    leftButtonOnClick,
    leftButtonType,
    rightButtonText,
    rightButtonType,
    rightButtonOnClick,
  } = props;

  // Left button used for redirectiong to URL or Editting
  const renderLeftButton = () => {
    if (leftButtonType === 'link') {
      return (
        <LinkButton
          className={'btn-sm btn-custom-teal-outline'}
          text={leftButtonText}
          href={leftButtonUrl}
        />
      );
    }
    if (leftButtonType === 'modal') {
      return (
        <Button
          className={'btn-sm btn-custom-teal-outline'}
          text={leftButtonText}
          onClick={leftButtonOnClick}
        />
      );
    }
    return null;
  };

  // Right button only used for actions
  const renderRightButton = () => {
    if (rightButtonOnClick) {
      return (
        <Button
          className={'btn-sm btn-custom-red-outline'}
          text={rightButtonText}
          onClick={rightButtonOnClick}
        />
      );
    }
    return null;
  };

  // if (rightButtonType) {
  return (
    <ButtonRow>
      {renderLeftButton({
        leftButtonText,
        leftButtonUrl,
        leftButtonOnClick,
        leftButtonType,
      })}

      {renderRightButton({
        rightButtonText,
        rightButtonType,
        rightButtonOnClick })}
    </ButtonRow>
  );
  // }

  // return null;
};

export const DocumentContentEditDialog = (props) => {
  const {
    title,
    type,
    details,
    display,
    closeDialog,
    documentAttachmentsSelector,
    documentAttachmentsDispatch,
    openAddDocumentContentDialog,
    documentContactsDispatch,
    documentContactsSelector,
    addButtonTitle,
    addDocumentContent,
  } = props;

  const [open, setOpen] = useState(false);

  let data = null;

  // Call the API to get the content based on the type
  useEffect(() => {
    if (type === 'EDIT_ATTACHMENTS') {
      documentAttachmentsDispatch({ projectId: details.project.id, documentId: details.id });
    }

    if (type === 'EDIT_CONTACTS') {
      documentContactsDispatch({ projectId: details.project.id, documentId: details.id });
    }
    // eslint-disable-next-line
  }, []);

  if (type === 'EDIT_ATTACHMENTS') {
    data = documentAttachmentsSelector;
  }
  if (type === 'EDIT_CONTACTS') {
    data = documentContactsSelector;
  }

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  const handleClose = () => {
    setOpen(false);
    closeDialog();
  };

  const deleteItem = ({ actionType, doc }) => {
    // eslint-disable-next-line no-console
    console.log('Will call saga to delete Item', actionType, doc);
  };

  const formatRecords = () => {
    const formattedRecords = [];

    if (type === 'EDIT_ATTACHMENTS') {
      data.forEach((doc) => {
        const formattedRecord = doc;
        formattedRecord.actions = (
          <Actions
            leftButtonType={'link'}
            leftButtonText={'View'}
            leftButtonUrl={doc.url}
            rightButtonOnClick={() => deleteItem({ actionType: type, doc })}
            rightButtonText={'Delete'}
          />
        );
        formattedRecords.push(formattedRecord);
      });
    }

    if (type === 'EDIT_CONTACTS') {
      data.forEach((doc) => {
        const formattedRecord = doc;
        formattedRecord.actions = (
          <Actions
            leftButtonType={'modal'}
            leftButtonText={'View/Edit'}
            rightButtonOnClick={() => deleteItem({ actionType: type, doc })}
            rightButtonText={'Delete'}
          />
        );
        formattedRecords.push(formattedRecord);
      });
    }

    return formattedRecords;
  };

  const renderTable = () => {
    if (type === 'EDIT_ATTACHMENTS') {
      return (
        <div className={'table-disable-highlight'} style={{ paddingTop: '20px' }}>
          <Table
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
    }

    if (type === 'EDIT_CONTACTS') {
      return (
        <div className={'table-disable-highlight'} style={{ paddingTop: '20px' }}>
          <Table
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
    }

    return null;
  };

  if (!data) {
    return (
      <>
        Loading
      </>
    );
  }

  return (
    <ReduxForm
      form={'documentContentEditDialog'}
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
              <h1>{title}</h1>
            </Grid>
          </Grid>
          <Button
            className={'btn-custom-teal-outline'}
            onClick={() => openAddDocumentContentDialog(addDocumentContent)}
            iconProps={{ name: 'plus-line' }}
          >
            {addButtonTitle}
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
  leftButtonText: T.string,
  leftButtonUrl: T.string,
  leftButtonOnClick: T.func,
  leftButtonType: T.string,
  rightButtonText: T.string,
  rightButtonType: T.string,
  rightButtonOnClick: T.func,
};

Actions.defaultProps = {
  leftButtonText: null,
  leftButtonUrl: null,
  leftButtonOnClick: null,
  leftButtonType: null,
  rightButtonText: null,
  rightButtonType: null,
  rightButtonOnClick: null,
};

DocumentContentEditDialog.propTypes = {
  title: T.string.isRequired,
  type: T.string.isRequired,
  details: T.object.isRequired,
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  addButtonTitle: T.string.isRequired,
  documentAttachmentsSelector: T.array,
  documentAttachmentsDispatch: T.func.isRequired,
  openAddDocumentContentDialog: T.func.isRequired,
  documentContactsDispatch: T.func.isRequired,
  documentContactsSelector: T.array,
  addDocumentContent: T.string.isRequired,
};

DocumentContentEditDialog.defaultProps = {
  documentAttachmentsSelector: null,
  documentContactsSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  documentAttachmentsSelector: selectors.getDocumentAttachments(),
  documentContactsSelector: selectors.getDocumentContacts(),
});

export const mapDispatchToProps = (dispatch) => ({
  updateField: (form, field, newValue) => dispatch(change(form, field, newValue)),
  documentAttachmentsDispatch: (params) => dispatch(actions.getDocumentAttachments(params)),
  documentContactsDispatch: (params) => dispatch(actions.getDocumentContacts(params)),
});

const usingRouter = withRouter(DocumentContentEditDialog);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
