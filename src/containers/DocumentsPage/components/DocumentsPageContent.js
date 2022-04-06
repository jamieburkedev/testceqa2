import React, { useState, useEffect } from 'react';
import { Page, LinkButton, Table, ConnectedAsync, Form as ReduxForm } from 'state-template';
import { useHistory, withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import T from 'prop-types';
import { reset, getFormValues } from 'redux-form';
import { headerPadding } from '../../../utils/environment';
import { calculateRole, showComponent } from '../../../utils/rendering';
import SearchPanel from './SearchPanel';
import rules from './rules.json';

const DocumentsPageContent = (props) => {
  const {
    refresh,
    authSelector,
    // organizationsSelector,
    formValues,
    getMyDocumentsDispatch,
    myDocumentsSelector,
    resetSearch,
  } = props;

  const history = useHistory();
  const pageLocation = history.location.pathname;

  const [projectSearchDisableState, setProjectSearchDisableState] = useState(false);
  const [schSearchDisableState, setSchSearchDisableState] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    getMyDocumentsDispatch({ authSelector });
  }, [refresh, getMyDocumentsDispatch, authSelector]);

  useEffect(() => {
    if (formValues === undefined) {
      setProjectSearchDisableState(false);
      setSchSearchDisableState(false);
    } else
    if (formValues) {
      if (formValues.schNumber !== undefined && formValues.schNumber.length > 0) {
        setProjectSearchDisableState(true);
      }

      if (formValues.projectNumber !== undefined && formValues.projectNumber.length > 0) {
        setSchSearchDisableState(true);
      }
    }
  }, [formValues]);

  const searchDocuments = () => {
    let searchCriteria = '';
    let i = 0;

    if (formValues) {
      if (formValues.projectStatus && formValues.projectStatus.length > 0) {
        formValues.projectStatus.forEach((status) => {
          i += 1;
          if (i > 1) {
            searchCriteria += `&projectStatus=${status}`;
          } else {
            searchCriteria += `projectStatus=${status}`;
          }
        });
      }
      if (formValues.projectNumber) {
        i += 1;
        if (i > 1) {
          searchCriteria += `&projectNumber=${formValues.projectNumber}`;
        } else {
          searchCriteria += `projectNumber=${formValues.projectNumber}`;
        }
      }
      if (formValues.schNumber) {
        i += 1;
        if (i > 1) {
          searchCriteria += `&schNumber=${formValues.schNumber}`;
        } else {
          searchCriteria += `schNumber=${formValues.schNumber}`;
        }
      }
      if (formValues.leadOrPublicAgency && formValues.leadOrPublicAgency.length > 0) {
        formValues.leadOrPublicAgency.forEach((org) => {
          i += 1;
          if (i > 1) {
            searchCriteria += `&org=${org.value}`;
          } else {
            searchCriteria += `org=${org.value}`;
          }
        });
      }
    }

    const search = {};
    search.criteria = searchCriteria;

    const { id } = authSelector;

    getMyDocumentsDispatch({ id, search });
  };

  const resetForm = () => {
    resetSearch();
  };

  const clickRow = (e, row) => {
    history.push({ pathname: `/documents/details/${row.project.id}/${row.id}`, row, pageLocation });
  };

  const renderTable = () => {
    if (myDocumentsSelector && myDocumentsSelector.length > 0) {
      return (
        <>
          <div style={{ margin: 'auto', width: '75%', textAlign: 'center', padding: '5px' }}>
            Click on a row below to see the details about a specific document or to take an action on the document, if applicable.
          </div>
          <div style={{ marginTop: '10px' }}>
            <strong>Total Results Found</strong>
            {': '}
            {myDocumentsSelector.length}
          </div>
          <div style={{ paddingTop: '0px' }}>
            <Table
                            //   defaultSorted={defaultSorted}
                            //   remote
              hideSearch
              data-test={'results-table'}
                            //   page={currentPageState}
                            //   sizePerPage={pageSizeState}
                            //   totalSize={totalCountState}
                            //   onTableChange={onTableChange}
              data={myDocumentsSelector}
              columns={[
                { dataField: 'id', hidden: true, text: '' },
                { dataField: 'id', text: 'Project', sort: true },
                { dataField: 'project.sch', text: 'SCH', sort: true },
                { dataField: 'title', text: 'Title', sort: true },
                { dataField: 'leadAgency.name', text: 'Agency', sort: true },
                { dataField: 'createdDate', text: 'Created', sort: true },
                { dataField: 'publishedDate', text: 'Published', sort: true },
                { dataField: 'status.name', text: 'Status', sort: true },
              ]}
              rowEvents={{ onClick: clickRow }}
            />
          </div>
        </>
      );
    }

    return (
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginTop: '10px' }}>
          <img alt={'No requests'} style={{ height: '100px' }} src={'../images/450px-Document-denied.svg.png'} />
        </div>
        No documents found
      </div>
    );
  };

  return (
    <div className={headerPadding()}>
      <Page title={'Documents'}>
        <ReduxForm
          form={'myProjects'}
          onSubmit={searchDocuments}
        >
          {showComponent('userIntro', rules, calculateRole(authSelector)) && (
            <p style={{ marginTop: '10px', border: '1px', borderStyle: 'solid', padding: '5px', backgroundColor: '#ccffe4' }}>
              The projects listed below contain documents you created.
            </p>
          )}
          <div style={{ marginBottom: '10px' }}>
            <LinkButton
              className={'btn-lg btn-custom-teal-outline'}
              iconProps={{ name: 'plus-line' }}
              text={'Create Document'}
              to={'/documents/create'}
            />
          </div>
          <SearchPanel
            // options={organizationsSelector.agencies}
            options={[]}
            resetForm={resetForm}
            projectSearchDisableState={projectSearchDisableState}
            schSearchDisableState={schSearchDisableState}
          />
          <ConnectedAsync delay={0}>
            {renderTable()}
          </ConnectedAsync>
        </ReduxForm>
      </Page>
    </div>
  );
};

DocumentsPageContent.propTypes = {
  refresh: T.number.isRequired,
  authSelector: T.object,
  formValues: T.object,
  myDocumentsSelector: T.array,
  getMyDocumentsDispatch: T.func.isRequired,
  resetSearch: T.func.isRequired,
  // authSelector: T.object,
  // broadcastsSelector: T.array,
  // broadcastsDispatch: T.func.isRequired,
};

DocumentsPageContent.defaultProps = {
  authSelector: null,
  formValues: undefined,
  myDocumentsSelector: undefined,
  // broadcastsSelector: [],
};

export const mapStateToProps = createStructuredSelector({
  formValues: getFormValues('myProjects'),
  authSelector: selectors.getAuth(),
  myDocumentsSelector: selectors.getMyDocuments(),
});

export const mapDispatchToProps = (dispatch) => ({
  resetSearch: () => dispatch(reset('myProjects')),
  getMyDocumentsDispatch: (data) => dispatch(actions.getMyDocuments(data)),
});

const usingRouter = withRouter(DocumentsPageContent);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
