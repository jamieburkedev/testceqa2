import React, { useEffect, useState } from 'react';
import { Page, Card, Button, ButtonRow } from 'state-template';
import { withRouter, useParams } from 'react-router-dom';
import { createStructuredSelector } from 'reselect';
import { connect } from 'react-redux';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import T from 'prop-types';
import { MuiThemeProvider } from '@material-ui/core/styles';
import Stepper from '@material-ui/core/Stepper';
import Step from '@material-ui/core/Step';
import StepLabel from '@material-ui/core/StepLabel';
import CheckCircleSharpIcon from '@mui/icons-material/CheckCircleSharp';
import BlockSharpIcon from '@mui/icons-material/BlockSharp';
import theme from '../../../style/components/mui';
import { calculateRole, showComponent } from '../../../utils/rendering';
import DocumentDetailsDialog from './DocumentDetailsDialog';
import DocumentAttachmentsAddDialog from './DocumentAttachmentsAddDialog';
import DocumentContentEditDialog from './DocumentContentEditDialog';
import DocumentContactDialog from './DocumentContactDialog';
import DocumentRegionDialog from './DocumentRegionDialog';
import DocumentCountyDialog from './DocumentCountyDialog';
import rules from './rules.json';

export const DocumentDetailsPageContent = (props) => {
  const {
    refresh,
    documentSelector,
    documentDispatch,
    authSelector,
  } = props;

  const { DOCUMENT_STATUS } = window.config;
  const [documentContentDialogState, setDocumentContentDialogState] = useState();

  const queryParams = useParams();
  const steps = ['Created', 'Submitted', 'Received', 'Published'];
  const { stepperTheme } = theme;
  let enableSubmitButton = true;
  let activeStep = 0;

  // Forces the page to rerender as refresh is Math.random().  Fixes the issue if page already loaded, but
  // user clicks on icon in header.  If no icon in header, remove refresh as a dependency.
  useEffect(() => {
    window.scrollTo(0, 0);

    documentDispatch(queryParams);
    // eslint-disable-next-line
  }, [refresh]);

  const stepper = () => (
    <div style={{ textAlign: 'center', paddingTop: '10px' }}>
      <div style={{ wordBreak: 'break-word' }}>
        <MuiThemeProvider theme={stepperTheme}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </MuiThemeProvider>
      </div>
    </div>
  );

  if (documentSelector && documentSelector.status) {
    // const steps = ['Created', 'Submitted', 'Received', 'Published'];
    if (documentSelector.status.id === DOCUMENT_STATUS.UNSUBMITTED) {
      activeStep = 0;
    } else if (documentSelector.status.id === DOCUMENT_STATUS.SUBMITTED) {
      activeStep = 1;
    } else if (documentSelector.status.id === DOCUMENT_STATUS.RECEIVED) {
      activeStep = 2;
    } else if (documentSelector.status.id === DOCUMENT_STATUS.PUBLISHED) {
      activeStep = 4;
    }
  }

  const documentSummaryCard = () => {
    if (documentSelector && documentSelector.project) {
      return (
        <div style={{ margin: '2vh auto', width: '90%', padding: '20px' }}>
          <Card style={{ backgroundColor: '#e3f6ff' }} className={'shadow-sm rounded card2'}>
            <div className={'row'}>
              <div className={'col-md-8'}>
                <div>
                  <strong>Project #: </strong>
                  {documentSelector.project.id}
                </div>

                <div>
                  <strong>SCH #: </strong>
                  {documentSelector.project.sch}
                </div>

                <div>
                  <strong>Document #: </strong>
                  {documentSelector.id}
                </div>

                <div>
                  <strong>Lead Agency: </strong>
                  {documentSelector.leadAgency.name}
                </div>

                <div>
                  <strong>Type: </strong>
                  {documentSelector.documentType.name.toUpperCase()}
                  {'|'}
                  <strong>SubType: </strong>
                  {documentSelector.documentType.subName.toUpperCase()}
                </div>
              </div>
              <div className={'col-md-4'}>
                <div>
                  <strong>Created Date: </strong>
                  {' '}
                  {documentSelector.createdDate}
                </div>

                <div>
                  <strong>Submitted Date: </strong>
                  {' '}
                  {documentSelector.submittedDate}
                </div>

                <div>
                  <strong>Received Date: </strong>
                  {' '}
                  {documentSelector.receivedDate}
                </div>

                <div>
                  <strong>Published Date: </strong>
                  {' '}
                  {documentSelector.publishedDate}
                </div>

                <div>
                  <strong>Updated Date: </strong>
                  {' '}
                  {documentSelector.updatedDate}
                </div>

              </div>
            </div>
          </Card>
          <Card style={{ backgroundColor: '#d1ffcc' }} className={'shadow-sm rounded card2'}>
            <div className={'row'}>
              <div className={'col-md-12'} style={{ textAlign: 'center', fontSize: '24px' }}>
                <strong>{documentSelector.status.name.toUpperCase()}</strong>
              </div>
            </div>
          </Card>
        </div>
      );
    }

    return 'NOT FOUND';
  };

  const statusIndicator = (location, status) => {
    if (status === 'Missing') {
      enableSubmitButton = false;
    }

    return (
      <>
        <hr style={{ marginBottom: '2px', marginTop: '2px' }} />
        <div className={'row'}>
          {/* <div className={'row border-bottom border-top'}> */}
          <div className={'col-md-8'}>
            <strong>{location}</strong>
          </div>
          {status === 'Fulfilled'
            ? (
              <>
                <div className={'col-md-1'} style={{ textAlign: 'right' }}>
                  <CheckCircleSharpIcon
                    style={{ fontSize: 30, color: 'green' }}
                  />
                </div>
                <div className={'col-md-3'} style={{ textAlign: 'right' }}>
                  <strong>{status}</strong>
                </div>
              </>
            )
            : (
              <>
                <div className={'col-md-1'} style={{ textAlign: 'right' }}>
                  <BlockSharpIcon
                    style={{ fontSize: 30, color: 'red' }}
                  />
                </div>
                <div className={'col-md-3'} style={{ textAlign: 'right' }}>
                  <strong>{status}</strong>
                </div>
              </>
            )}
        </div>
      </>
    );
  };

  const showButton = () => {
    if (documentSelector.status.id === DOCUMENT_STATUS.UNSUBMITTED) {
      return (
        <div style={{ paddingTop: '10px', textAlign: 'center' }}>
          <Button
            className={'btn-custom-teal-outline btn'}
            name={'submit'}
            disabled={!enableSubmitButton}
          >
            Submit
          </Button>
        </div>
      );
    }

    return null;
  };

  const isFulfilled = (type) => {
    if (type === 'Location') {
      if (documentSelector.locationCount > 0) {
        return 'Fulfilled';
      }

      return 'Missing';
    }
    if (type === 'Local Action Type') {
      if (documentSelector.localActionCount > 0) {
        return 'Fulfilled';
      }

      return 'Missing';
    }
    if (type === 'Project Issues') {
      if (documentSelector.projectIssuesCount > 0) {
        return 'Fulfilled';
      }

      return 'Missing';
    }
    if (type === 'Development Types') {
      if (documentSelector.developmentTypesCount > 0) {
        return 'Fulfilled';
      }

      return 'Missing';
    }
    if (type === 'Review Agencies') {
      if (documentSelector.reviewAgenciesCount > 0) {
        return 'Fulfilled';
      }

      return 'Missing';
    }
    if (type === 'Contacts') {
      if (documentSelector.contactsCount > 0) {
        return 'Fulfilled';
      }

      return 'Missing';
    }
    if (type === 'Region / County / City') {
      if (documentSelector.regionsCount > 0) {
        return 'Fulfilled';
      }

      return 'Missing';
    }

    return null;
  };

  const statusIndicatorsCard = () => {
    if (documentSelector.status.id === DOCUMENT_STATUS.UNSUBMITTED) {
      return (
        <div className={'border'} style={{ backgroundColor: '#f7f7f7', margin: 'auto', width: '60%', borderRadius: '8px', border: '1px', bordeColor: 'lightgrey', paddingTop: '5px', paddingBottom: '5px', paddingLeft: '10px', paddingRight: '10px' }}>
          <h2 style={{ textAlign: 'center' }}>Submission Status</h2>
          {showComponent('locationIndicator', rules, calculateRole(authSelector), ['noc']) && (
            statusIndicator('Location', isFulfilled('Location'))
          )}
          {showComponent('localActionTypeIndicator', rules, calculateRole(authSelector), ['noc']) && (
            statusIndicator('Local Action Type', isFulfilled('Local Action Type'))
          )}
          {showComponent('projectIssuesIndicator', rules, calculateRole(authSelector), ['noc']) && (
            statusIndicator('Project Issues', isFulfilled('Project Issues'))
          )}
          {showComponent('developmentTypesIndicator', rules, calculateRole(authSelector), ['noc']) && (
            statusIndicator('Development Types', isFulfilled('Development Types'))
          )}
          {showComponent('reviewAgenciesIndicator', rules, calculateRole(authSelector), ['noc']) && (
            statusIndicator('Review Agencies', isFulfilled('Review Agencies'))
          )}
          {showComponent('contactsIndicator', rules, calculateRole(authSelector), ['noc']) && (
            statusIndicator('Contacts', isFulfilled('Contacts'))
          )}
          {showComponent('regionsIndicator', rules, calculateRole(authSelector), ['noc']) && (
            statusIndicator('Region / County / City', isFulfilled('Region / County / City'))
          )}
          {showButton()}
        </div>
      );
    }

    return null;
  };

  const editLeft = () => {
    // eslint-disable-next-line no-console
    console.log('editLeft');
  };

  const editRight = () => {
    // eslint-disable-next-line no-console
    console.log('editRight');
  };

  const documentWidget = (title, description, count, leftButtonName, leftButtonTitle, leftCallback, rightButtonName, rightButtonTitle, rightCallback) => {
    if (rightButtonName === undefined) {
      return (
        <div className={'row align-items-center'}>
          <div className={'col-md-8'}>
            <strong>{title}</strong>
            <br />
            {description}
          </div>
          <div className={'col-md-1 '} style={{ fontSize: '24px' }}>
            {count}
          </div>
          <div className={'col-md-3'}>
            <ButtonRow style={{ textAlign: 'right', paddingRight: '55px' }}>
              <Button
                className={'btn-custom-teal-outline btn-sm'}
                name={leftButtonName}
                onClick={leftCallback}
              >
                {leftButtonTitle}
              </Button>

            </ButtonRow>
          </div>
        </div>
      );
    }

    return (
      <div className={'row align-items-center'}>
        <div className={'col-md-8'}>
          <strong>{title}</strong>
          <br />
          {description}
        </div>
        <div className={'col-md-1 '} style={{ fontSize: '24px' }}>
          {count}
        </div>
        <div className={'col-md-3'}>
          <ButtonRow style={{ textAlign: 'right' }}>
            <Button
              className={'btn-custom-teal-outline btn-sm'}
              name={leftButtonName}
              onClick={leftCallback}
            >
              {leftButtonTitle}
            </Button>
            <Button
              className={'btn-custom-teal-outline btn-sm'}
              name={rightButtonName}
              onClick={rightCallback}
            >
              {rightButtonTitle}
            </Button>
          </ButtonRow>
        </div>
      </div>
    );
  };

  const openEditDocumentDetailsDialog = () => {
    setDocumentContentDialogState('EDIT_DETAILS');
  };

  const openEditDocumentAttachmentsDialog = () => {
    setDocumentContentDialogState('EDIT_ATTACHMENTS');
  };

  const openAddDocumentAttachmentsDialog = () => {
    setDocumentContentDialogState('ADD_ATTACHMENT');
  };

  const openEditDocumentContactsDialog = () => {
    setDocumentContentDialogState('EDIT_CONTACTS');
  };

  const openAddDocumentContactsDialog = () => {
    setDocumentContentDialogState('ADD_CONTACT');
  };

  const openEditDocumentRegionDialog = () => {
    setDocumentContentDialogState('EDIT_REGIONS');
  };

  const openEditDocumentCountyDialog = () => {
    setDocumentContentDialogState('EDIT_COUNTIES');
  };

  const renderDetails = () => {
    if (documentSelector) {
      return (
        <>
          <h2 style={{ textAlign: 'center', paddingTop: '30px' }}>Document Details</h2>
          <div className={''} style={{ margin: 'auto', width: '80%' }}>
            {documentWidget('Document Details', 'Basic information regarding this document', null, 'editDocumentDetails', 'Edit', openEditDocumentDetailsDialog)}
            <hr />
            {documentWidget('Attachments', 'Attachments are ...', documentSelector.attachmentsCount, 'editAttachments', 'Edit', openEditDocumentAttachmentsDialog, 'addAttachments', 'Add', openAddDocumentAttachmentsDialog)}
            <hr />
            {documentWidget('Contacts', 'Contacts are ...', documentSelector.contactsCount, 'editContacts', 'Edit', openEditDocumentContactsDialog, 'addContacts', 'Add', openAddDocumentContactsDialog)}
            <hr />
            {documentWidget('Regions', 'Regions are ...', documentSelector.regionsCount, 'editRegions', 'Edit', openEditDocumentRegionDialog)}
            <hr />
            {documentWidget('Counties', 'Counties are ...', documentSelector.countiesCount, 'editCounties', 'Edit', openEditDocumentCountyDialog)}
            <hr />
            {documentWidget('Cities', 'Cities are ...', documentSelector.citiesCount, 'editCities', 'Edit', editLeft, 'addCities', 'Add', editRight)}
            <hr />
            {documentWidget('Location Details', 'Location Details are ...', null, 'editLocationDetails', 'Edit', editLeft, 'addLocationDetails', 'Add', editRight)}
            <hr />
            {documentWidget('Local Action Types', 'Local Action Types are ...', documentSelector.localActionCounts, 'editLocalAction', 'Edit', editLeft, 'addLocalAction', 'Add', editRight)}
            <hr />
            {documentWidget('Development Types', 'Development Types are ...', documentSelector.developmentTypesCount, 'editDevelopmentTypes', 'Edit', editLeft, 'addDevelopmentTypes', 'Add', editRight)}
            <hr />
            {documentWidget('Project Issues', 'Project Issues are ...', documentSelector.projectIssuesCount, 'editProjectIssues', 'Edit', editLeft, 'addProjectIssues', 'Add', editRight)}
            <hr />
            {documentWidget('Review Agencies', 'Review Agencies are ...', documentSelector.reviewAgenciesCount, 'editReviewAgencies', 'Edit', editLeft, 'addReviewAgencies', 'Add', editRight)}
            <hr />
            {documentWidget('Review Periods', 'Review Periods are ...', null, 'editReviewPeriods', 'Edit', editLeft)}
            <hr />

            {showComponent('superUserFeatures', rules, calculateRole(authSelector)) && (
            <>
              <h2 style={{ textAlign: 'center', paddingTop: '0px' }}>Super User</h2>
              {documentWidget('Submitter Information', 'Contact Information regarding the submitter.', null, 'viewSubmitterInfo', 'View', editLeft)}
              <hr />
              {documentWidget('Internal Notes', 'Internal Notes are ...', documentSelector.internalNotesCount, 'editInternalNotes', 'Edit', editLeft, 'addInternalNotes', 'Add', editRight)}
              <hr />
              {documentWidget('Library', 'The library is for internal use. These files will not be published to the portal.', documentSelector.libraryCount, 'editLibrary', 'Edit', editLeft, 'addLibrary', 'Add', editRight)}
              <hr />
              {documentWidget('Letters', 'Letters are ...', documentSelector.lettersCount, 'editLetters', 'Edit', editLeft, 'addLetters', 'Add', editRight)}
              <hr />
              {documentWidget('Posted Date', 'The Posted Date is initially set to the same date as the Submitted Date. The Posted Date will be displayed on CEQAnet, not the Publish Date', null, 'editPostedDate', 'Edit', editLeft)}
            </>
            )}
          </div>
        </>
      );
    }
    return null;
  };

  const closeDialog = () => {
    setDocumentContentDialogState();
  };

  const changeDialog = (mode) => {
    if (mode === 'ADD_ATTACHMENT') {
      setDocumentContentDialogState('ADD_ATTACHMENT');
    }

    if (mode === 'EDIT_CONTACT') {
      setDocumentContentDialogState('EDIT_CONTACT');
    }

    if (mode === 'ADD_CONTACT') {
      setDocumentContentDialogState('ADD_CONTACT');
    }

    if (mode === 'EDIT_REGIONS') {
      setDocumentContentDialogState('EDIT_REGIONS');
    }
  };

  const renderDocumentContentDialog = () => {
    if (documentContentDialogState === 'EDIT_DETAILS') {
      return (
        <DocumentDetailsDialog
          display
          closeDialog={(x) => closeDialog(x)}
          details={documentSelector}
        />
      );
    }

    if (documentContentDialogState === 'EDIT_ATTACHMENTS') {
      return (
        <DocumentContentEditDialog
          title={'Attachments'}
          type={documentContentDialogState}
          display
          closeDialog={closeDialog}
          addButtonTitle={'Add Attachment'}
          changeDocumentContent={'EDIT_ATTACHMENT'}
          addDocumentContent={'ADD_ATTACHMENT'}
          details={documentSelector}
          changeDocumentDialog={changeDialog}
        />
      );
    }

    if (documentContentDialogState === 'ADD_ATTACHMENT') {
      return (
        <DocumentAttachmentsAddDialog
          display
          closeDialog={(x) => closeDialog(x)}
          details={documentSelector}
        />
      );
    }

    if (documentContentDialogState === 'EDIT_CONTACTS') {
      return (
        <DocumentContentEditDialog
          title={'Contacts'}
          type={documentContentDialogState}
          display
          closeDialog={closeDialog}
          addButtonTitle={'Add Contact'}
          changeDocumentContent={'EDIT_CONTACT'}
          addDocumentContent={'ADD_CONTACT'}
          details={documentSelector}
          changeDocumentDialog={changeDialog}
        />
      );
    }

    if (documentContentDialogState === 'EDIT_CONTACT') {
      return (
        <DocumentContactDialog
          type={documentContentDialogState}
          display
          closeDialog={closeDialog}
        />
      );
    }

    if (documentContentDialogState === 'ADD_CONTACT') {
      return (
        <DocumentContactDialog
          type={documentContentDialogState}
          display
          closeDialog={closeDialog}
        />
      );
    }

    if (documentContentDialogState === 'EDIT_REGIONS') {
      return (
        <DocumentRegionDialog
          type={documentContentDialogState}
          display
          details={documentSelector}
          closeDialog={closeDialog}
        />
      );
    }

    if (documentContentDialogState === 'EDIT_COUNTIES') {
      return (
        <DocumentCountyDialog
          type={documentContentDialogState}
          display
          details={documentSelector}
          closeDialog={closeDialog}
        />
      );
    }

    return null;
  };

  if (documentSelector !== null) {
    return (
      <Page title={documentSelector.title}>
        <>
          {stepper()}
          {documentSummaryCard()}
          {statusIndicatorsCard()}
          {renderDetails()}
          {renderDocumentContentDialog()}
        </>
      </Page>
    );
  }
  return (
    <Page>
      <p>Loading ...</p>
    </Page>
  );
};

DocumentDetailsPageContent.propTypes = {
  documentSelector: T.object,
  refresh: T.number.isRequired,
  authSelector: T.object,
  documentDispatch: T.func.isRequired,
};

DocumentDetailsPageContent.defaultProps = {
  documentSelector: null,
  authSelector: null,
};

// Name all selector variables ending with "Selector".  This makes it easier to distingush between
// selector and other variables
export const mapStateToProps = createStructuredSelector({
  documentSelector: selectors.getDocument(),
  authSelector: selectors.getAuth(),
});

// Name all dispatch variables ending with "Dispatch".  This makes it easier to distingush between
// dispatch and other variables
export const mapDispatchToProps = (dispatch) => ({
  documentDispatch: (data) => dispatch(actions.getDocument(data)),
});

const usingRouter = withRouter(DocumentDetailsPageContent);
const withRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default withRedux;
