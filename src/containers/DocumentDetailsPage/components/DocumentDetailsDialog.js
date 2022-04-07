import React, { useEffect, useState } from 'react';
import T from 'prop-types';
import { Button, ButtonRow, FieldDate, FieldReactSelect, FieldInput, Form as ReduxForm } from 'state-template';
import { Dialog, DialogContent } from '@material-ui/core';
import { FixedSizeList as List } from 'react-window';
import { components, createFilter } from 'react-select';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { Grid } from '@mui/material';
import { change } from 'redux-form';
import schema from '../../../schema/schema';

const height = 35;

const indicatorSeparatorStyle = {
  alignSelf: 'stretch',
  backgroundColor: 'lightgray',
  width: 1,
};

const CaretDownIcon = () => <div className={'ca-gov-icon-triangle-down'} />;

const DropdownIndicator = (props) => (
  <components.DropdownIndicator {...props}>
    <CaretDownIcon />
  </components.DropdownIndicator>
);

const IndicatorSeparator = ({ innerProps }) => <span style={indicatorSeparatorStyle} {...innerProps} />;

const MenuList = (props) => {
  const { children, maxHeight } = props;

  return (
    <List
      height={maxHeight}
      itemCount={children.length}
      itemSize={height}
    >
      {({ index, style }) => <div style={style}>{children[index]}</div>}
    </List>
  );
};

export const DocumentDetailsDialog = (props) => {
  const {
    display,
    closeDialog,
    organizationsSelector,
    documentTypesSelector,
    details,
    updateField,
  } = props;

  const findDocumentSubTypeValues = (subType) => {
    let subTypes = [];

    const foundSubTypes = documentTypesSelector.find((x) => x.value === subType);
    if (foundSubTypes) {
      subTypes = foundSubTypes.types;
    }

    return subTypes;
  };

  const [open, setOpen] = useState(false);
  const [documentTypeState, setDocumentTypeState] = useState();
  const [documentSubTypeState, setDocumentSubTypeState] = useState([]);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  useEffect(() => {
    if (documentTypeState) {
      if (documentTypeState === 'nod') {
        setDocumentSubTypeState(findDocumentSubTypeValues(documentTypeState));
        updateField('documentDetailsDialog', 'documentSubtype', []);
      } else if (documentTypeState === 'noc') {
        setDocumentSubTypeState(findDocumentSubTypeValues(documentTypeState));
        updateField('documentDetailsDialog', 'documentSubtype', []);
      } else {
        setDocumentSubTypeState(findDocumentSubTypeValues(documentTypeState));
        updateField('documentDetailsDialog', 'documentSubtype', []);
      }
    }
    // eslint-disable-next-line
    }, [documentTypeState]);

  const handleClose = () => {
    setOpen(false);
    closeDialog('documentDetailsDialog');
  };

  // console.log(details);
  const initialValues = {
    documentTitle: details.title,
    documentDescription: details.documentDescription,
    receivedDate: details.receivedDate,
    leadOrPublicAgency: { value: details.leadAgency.id, label: details.leadAgency.name },
    documentType: { value: details.documentType.id, label: details.documentType.name },
    documentSubtype: { value: details.documentType.subId, label: details.documentType.subName },
  };

  useEffect(() => {
    setDocumentSubTypeState(findDocumentSubTypeValues(details.documentType.id));
    // eslint-disable-next-line
  }, []);

  const changeDocumentType = (event) => {
    setDocumentTypeState(event.value);
  };

  return (
    <ReduxForm
      form={'documentDetailsDialog'}
      onSubmit={'submit'}
      initialValues={initialValues}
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
              <h1>Document Details</h1>
            </Grid>
          </Grid>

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
                styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
              />
            </div>
          </div>

          <div className={'row'}>
            <div className={'col-md-5'}>
              <FieldReactSelect
                {...schema.document.documentType}
                options={documentTypesSelector}
                onChange={changeDocumentType}
                styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
              />
            </div>
            <div className={'col-md-7'}>
              <FieldReactSelect
                {...schema.document.subType}
                options={documentSubTypeState}
                required={documentSubTypeState.length > 0}
                isDisabled={!(documentSubTypeState.length > 0)}
                styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
              />
            </div>
          </div>

          <div className={'row'}>
            <div className={'col-md-5'}>
              <FieldDate
                {...schema.document.receivedDate}
              />
            </div>
          </div>

          <div className={'row'}>
            <div className={'col-md-12'}>
              <div>
                <FieldInput
                  {...schema.document.title}
                  maxLength={schema.document.title.length}
                />
              </div>
            </div>
          </div>
          <div className={'row'}>
            <div className={'col-md-12'}>
              <FieldInput
                {...schema.document.description}
                maxLength={schema.document.description.length}
              />

            </div>
          </div>
          <ButtonRow style={{ textAlign: 'right' }}>
            <Button
              className={'btn-custom-teal-outline'}
              onClick={handleClose}
              name={'close'}
              style={{ marginRight: '5px' }}
            >
              Close
            </Button>
            <Button
              className={'btn-custom-teal-outline'}
              onClick={handleClose}
              name={'close'}
            >
              Save
            </Button>
          </ButtonRow>

        </DialogContent>

      </Dialog>

    </ReduxForm>
  );
};

DocumentDetailsDialog.propTypes = {
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  organizationsSelector: T.object,
  documentTypesSelector: T.array.isRequired,
  details: T.object,
  updateField: T.func.isRequired,
};

DocumentDetailsDialog.defaultProps = {
  organizationsSelector: [],
  details: null,
};

IndicatorSeparator.propTypes = {
  innerProps: T.object,
};

IndicatorSeparator.defaultProps = {
  innerProps: null,
};

MenuList.propTypes = {
  children: T.object.isRequired,
  maxHeight: T.number.isRequired,
};

export const mapStateToProps = createStructuredSelector({
  documentTypesSelector: selectors.getDocumentTypes(),
  organizationsSelector: selectors.getOrganizations(),
});

export const mapDispatchToProps = (dispatch) => ({
  updateField: (form, field, newValue) => dispatch(change(form, field, newValue)),
});

const usingRouter = withRouter(DocumentDetailsDialog);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
