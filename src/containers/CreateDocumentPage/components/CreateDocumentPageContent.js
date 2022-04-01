import React, { useEffect, useState, Component } from 'react';
import { Page, FieldCheckboxes, FieldDate, FieldInput, Button, FieldRadioButtons, Form as ReduxForm, FieldReactSelect } from 'state-template';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import T from 'prop-types';
import { getFormValues, change, reset } from 'redux-form';
import { FixedSizeList as List } from 'react-window';
import { components, createFilter } from 'react-select';
import { calculateRole, showComponent, disableComponent } from '../../../utils/rendering';
import rules from './rules.json';
import { newProjectSchema, documentSchema, existingProject } from './schema';
import { headerPadding } from '../../../utils/environment';

const height = 35;

export const indicatorSeparatorStyle = {
  alignSelf: 'stretch',
  backgroundColor: 'lightgray',
  width: 1,
};

const CaretDownIcon = () => <div className={'ca-gov-icon-triangle-down'} />;

export const DropdownIndicator = (props) => (
  <components.DropdownIndicator {...props}>
    <CaretDownIcon />
  </components.DropdownIndicator>
);

// eslint-disable-next-line max-len
export const IndicatorSeparator = ({ innerProps }) => <span style={indicatorSeparatorStyle} {...innerProps} />;

// eslint-disable-next-line react/prefer-stateless-function
class MenuList extends Component {
  render() {
    const { children, maxHeight } = this.props;

    return (
      <List
        height={maxHeight}
        itemCount={children.length}
        itemSize={height}
      >
        {({ index, style }) => <div style={style}>{children[index]}</div>}
      </List>
    );
  }
}

const CreateDocumentPageContent = (props) => {
  const {
    refresh,
    authSelector,
    documentTypesSelector,
    formValues,
    updateField,
    organizationsSelector,
    getProject,
    projectSelector,
    resetForm,
  } = props;

  const MAX_TITLE_LENGTH = 256;
  const MAX_DESCRIPTION_LENGTH = 2048;

  const currentDate = new Date();
  const day = currentDate.getDate();
  const month = currentDate.getMonth() + 1;
  const year = currentDate.getFullYear();

  const [numProjectTitleCharactersState, setNumProjectTitleCharactersState] = useState(0);
  const [numProjectDescriptionCharactersState, setNumProjectDescriptionCharactersState] = useState(0);
  const [numDocumentTitleCharactersState, setNumDocumentTitleCharactersState] = useState(0);
  const [numDocumentDescriptionCharactersState, setNumDocumentDescriptionCharactersState] = useState(0);
  const [numPresentLandUseCharactersState, setNumPresentLandUseCharactersState] = useState(0);
  const [documentTypeState, setDocumentTypeState] = useState();
  const [documentSubTypeState, setDocumentSubTypeState] = useState([]);
  const [foundProjectState, setFoundProjectState] = useState();
  const [currentDocumentCreationType, setCurrentDocumentCreationType] = useState('1');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [refresh]);

  const findDocumentSubTypeValues = (subType) => {
    let subTypes = [];

    const foundSubTypes = documentTypesSelector.find((x) => x.value === subType);
    if (foundSubTypes) {
      subTypes = foundSubTypes.types;
    }

    return subTypes;
  };

  useEffect(() => {
    if (formValues) {
      if (formValues.projectRadioButtons !== currentDocumentCreationType) {
        const currentProjectRadioButton = formValues.projectRadioButtons;
        setCurrentDocumentCreationType(formValues.projectRadioButtons);
        resetForm();
        updateField('newProject', 'projectRadioButtons', currentProjectRadioButton);
      }
    }
    // eslint-disable-next-line
  }, [formValues]);

  useEffect(() => {
    if (documentTypeState === 'nod') {
      setDocumentSubTypeState(findDocumentSubTypeValues(documentTypeState));
      updateField('newProject', 'documentSubType', []);
    } else if (documentTypeState === 'noc') {
      setDocumentSubTypeState(findDocumentSubTypeValues(documentTypeState));
      updateField('newProject', 'documentSubType', []);
    } else {
      setDocumentSubTypeState(findDocumentSubTypeValues(documentTypeState));
      updateField('newProject', 'documentSubType', []);
    }
    // eslint-disable-next-line
    }, [documentTypeState]);

  useEffect(() => {
    if (projectSelector) {
      if (projectSelector.length > 0) {
        setFoundProjectState('Found');
        updateField('newProject', 'projectTitle', projectSelector[0].title);
        updateField('newProject', 'projectDescription', projectSelector[0].description);
      } else {
        setFoundProjectState(`Cannot Find SCH: ${formValues.existingProject}`);
      }
    }
    // eslint-disable-next-line
  }, [projectSelector]);

  const initialValues = {
    projectRadioButtons: '1',
    receivedDate: `${year}/${month}/${day}`,
  };

  const findProject = () => {
    const queryParameters = [];
    queryParameters.push({ sch: formValues.existingProject });

    getProject(queryParameters);
  };

  const projectDocuments = () => {
    if (foundProjectState === 'Found') {
      return (
        <Button
          text={'View Project Documents'}
          className={'btn-custom-teal-outline'}
          // onClick={'showProjectDocuments'}
          style={{ align: 'middle' }}
        />
      );
    }
    // setFoundProjectState('sdfsdsd');

    return null;
  };

  const searchBySch = () => {
    if (formValues && formValues.projectRadioButtons === '2') {
      return (
        <>
          <div style={{ textAlign: 'right' }}>
            <Button
              text={'Search'}
              className={'btn-custom-teal-outline'}
              onClick={findProject}
              style={{ align: 'right' }}
            />
          </div>
          <p style={{ textAlign: 'middle', fontStyle: 'italic' }}>Note: Only published projects have a SCH number</p>
          <FieldInput
            {...existingProject}
          />
          {projectDocuments()}
          {foundProjectState !== 'Found' ? foundProjectState : null}
        </>
      );
    }
    return null;
  };

  const createDocumentOptions = () => (
    <>
      {showComponent('projectSelector', rules, calculateRole(authSelector)) && (
        <FieldRadioButtons
          inline
          {...newProjectSchema.type}
          options={[
            { value: '1', label: 'New Project' },
            { value: '2', label: 'Exisiting Published Project (SCH)' },
            { value: '3', label: 'New Project from SCH Stamp (OPR Only)' },
          ]}
          disabled={disableComponent('projectSelector', rules, calculateRole(authSelector))}
        />
      )}
      {searchBySch()}
    </>
  );

  const projectDetails = () => {
    if (formValues) {
      if (formValues.projectRadioButtons === '1' || foundProjectState === 'Found') {
        return (
          <>
            <h2>Project Details</h2>
            <div>
              <FieldInput
                {...newProjectSchema.title}
                onChange={(event) => setNumProjectTitleCharactersState(event.target.value.length)}
                maxLength={MAX_TITLE_LENGTH}
              />
              <div style={{ fontSize: '80%', fontWeight: '400', marginTop: '-13px', paddingBottom: '9px' }}>
                {MAX_TITLE_LENGTH - numProjectTitleCharactersState}
                {' '}
                characters left
              </div>
            </div>
            <div>
              <FieldInput
                {...newProjectSchema.description}
                onChange={(event) => setNumProjectDescriptionCharactersState(event.target.value.length)}
                maxLength={MAX_TITLE_LENGTH}
              />
              <div style={{ fontSize: '80%', fontWeight: '400', marginTop: '-13px' }}>
                {MAX_DESCRIPTION_LENGTH - numProjectDescriptionCharactersState}
                {' '}
                characters left
              </div>
            </div>
            <hr />
          </>
        );
      }
    }

    return null;
  };

  const changeDocumentType = (event) => {
    setDocumentTypeState(event.value);
  };

  const copyProjectValues = () => {
    if (formValues) {
      updateField('newProject', 'documentTitle', formValues.projectTitle);
      updateField('newProject', 'documentDescription', formValues.projectDescription);
    }
  };

  const documentDetails = () => {
    if (formValues) {
      if (formValues.projectRadioButtons === '1' || foundProjectState === 'Found') {
        return (
          <>
            <div className={'row'}>
              <div className={'col-md-8'}>
                <h2 style={{ marginTop: '-1px' }}>Document Details</h2>
              </div>
              <div className={'col-md-4'}>
                <div style={{ textAlign: 'right' }}>
                  <Button
                    className={'btn-custom-teal-outline btn-sm'}
                    name={'copyFromProject'}
                    onClick={copyProjectValues}
                  >
                    Copy from Project
                  </Button>
                </div>
              </div>
            </div>
            <div className={'row'}>
              <div className={'col-md-12'}>
                <FieldReactSelect
                  name={'leadOrPublicAgency'}
                  filterOption={createFilter({ ignoreAccents: false })}
                  components={{ MenuList, IndicatorSeparator, DropdownIndicator }}
                  options={organizationsSelector.agencies}
                  placeholder={'Choose Lead/Public Agency'}
                  label={'Lead/Public Agency'}
                  required
                />
              </div>
            </div>
            <div className={'row'}>
              <div className={'col-md-5'}>
                <FieldReactSelect
                  {...documentSchema.documentType}
                  options={documentTypesSelector}
                  onChange={changeDocumentType}
                />
              </div>
              <div className={'col-md-7'}>
                <FieldReactSelect
                  {...documentSchema.documentSubType}
                  options={documentSubTypeState}
                  required={documentSubTypeState.length > 0}
                  isDisabled={!(documentSubTypeState.length > 0)}
                />
              </div>
            </div>

            {showComponent('receivedDate', rules, calculateRole(authSelector)) && (
            <div className={'row'}>
              <div className={'col-md-5'}>
                <FieldDate
                  {...documentSchema.receivedDate}
                />
              </div>
            </div>
            )}
            <div>
              <FieldInput
                {...documentSchema.title}
                onChange={(event) => setNumDocumentTitleCharactersState(event.target.value.length)}
                maxLength={MAX_TITLE_LENGTH}
              />
              <div style={{ fontSize: '80%', fontWeight: '400', marginTop: '-13px', paddingBottom: '9px' }}>
                {MAX_TITLE_LENGTH - numDocumentTitleCharactersState}
                {' '}
                characters left
              </div>
            </div>
            <div>
              <FieldInput
                {...documentSchema.description}
                onChange={(event) => setNumDocumentDescriptionCharactersState(event.target.value.length)}
                maxLength={MAX_TITLE_LENGTH}
              />
              <div style={{ fontSize: '80%', fontWeight: '400', marginTop: '-13px', paddingBottom: '9px' }}>
                {MAX_DESCRIPTION_LENGTH - numDocumentDescriptionCharactersState}
                {' '}
                characters left
              </div>
            </div>
            {showComponent('presentLandUse', rules, calculateRole(authSelector), [documentTypeState]) && (
            <div>
              <FieldInput
                {...documentSchema.presentLandUse}
                onChange={(event) => setNumPresentLandUseCharactersState(event.target.value.length)}
                maxLength={MAX_TITLE_LENGTH}
                disabled={disableComponent('presentLandUse', rules, calculateRole(authSelector))}
              />
              <div style={{ fontSize: '80%', fontWeight: '400', marginTop: '-13px', paddingBottom: '9px' }}>
                {MAX_DESCRIPTION_LENGTH - numPresentLandUseCharactersState}
                {' '}
                characters left
              </div>
            </div>
            )}
            {showComponent('disclaimerNOD', rules, calculateRole(authSelector), [documentTypeState]) && (
            <div style={{ border: '1px', paddingTop: '10px', paddingLeft: '10px', paddingRight: '10px', marginBottom: '10px', borderStyle: 'solid', borderColor: 'lightgrey' }}>
              <FieldCheckboxes
                inline
                required
                name={'nodFee'}
                options={[
                  {
                    value: 'value1', label: 'State Lead agencies filing Notice of Determinations (NOD) must pay the California Department of Fish & Wildlife (CDFW) filing fee to OPR or provide CDFW issued No Effect Determination. (FEES must be received at the same time of filed NOD – IN ORDER TO POST)',

                  },
                ]}
              />
            </div>
            )}
          </>
        );
      }
    }

    return null;
  };

  const submit = () => {
    // eslint-disable-next-line no-alert
    alert('Project Successfully Created');
  };

  const createDocumentButton = () => {
    if (formValues) {
      if (formValues.projectRadioButtons === '1' || foundProjectState === 'Found') {
        return (
          <div style={{ textAlign: 'right' }}>
            <Button
              type={'submit'}
              className={'btn-custom-teal-outline'}
              name={'submit'}
            >
              Create Document
            </Button>
          </div>
        );
      }
    }

    return null;
  };

  return (
    <div className={headerPadding()}>
      <Page title={'Create a Document'}>
        <ReduxForm
          form={'newProject'}
          onSubmit={submit}
          initialValues={initialValues}
        >
          <p style={{ marginTop: '10px', border: '1px', borderStyle: 'solid', padding: '5px', backgroundColor: '#ccffe4' }}>
            Create a new project and document or add a new document to an existing project.
          </p>
          <div style={{ backgroundColor: '#f7f7f7', borderRadius: '10px', margin: '2vh auto', paddingLeft: '10px', paddingRight: '10px', paddingTop: '5px', paddingBottom: '7px' }} className={'shadow'}>
            {createDocumentOptions()}
            {projectDetails()}
            {documentDetails()}
            {createDocumentButton()}
          </div>
        </ReduxForm>
      </Page>
    </div>
  );
};

IndicatorSeparator.propTypes = {
  innerProps: T.object,
};

IndicatorSeparator.defaultProps = {
  innerProps: null,
};

MenuList.propTypes = {
  children: T.array.isRequired,
  maxHeight: T.number.isRequired,
};

CreateDocumentPageContent.propTypes = {
  refresh: T.number.isRequired,
  authSelector: T.object,
  documentTypesSelector: T.array,
  formValues: T.object,
  updateField: T.func.isRequired,
  organizationsSelector: T.object,
  getProject: T.func.isRequired,
  resetForm: T.func.isRequired,
  projectSelector: T.array,
};

CreateDocumentPageContent.defaultProps = {
  authSelector: null,
  documentTypesSelector: null,
  formValues: undefined,
  organizationsSelector: null,
  projectSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  authSelector: selectors.getAuth(),
  documentTypesSelector: selectors.getDocumentTypes(),
  organizationsSelector: selectors.getOrganizations(),
  projectSelector: selectors.getProjects(),
  formValues: getFormValues('newProject'),
});

export const mapDispatchToProps = (dispatch) => ({
  updateField: (form, field, newValue) => dispatch(change(form, field, newValue)),
  getProject: (sch) => dispatch(actions.getProjects(sch)),
  resetForm: () => dispatch(reset('newProject')),
});

const usingRouter = withRouter(CreateDocumentPageContent);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
