import React, { useEffect, useState } from 'react';
import T from 'prop-types';
import { FieldReactSelect, Button, ButtonRow, Form as ReduxForm } from 'state-template';
import { Dialog, DialogContent } from '@material-ui/core';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { Grid } from '@mui/material';
import schema from './schema';

export const DocumentCountyDialog = (props) => {
  const {
    display,
    closeDialog,
    countiesSelector,
    editDocumentCountiesSelector,
    editDocumentCountiesDispatch,
    details,
  } = props;

  // const { region } = schema;
  const [open, setOpen] = useState(false);

  const counties = [];

  const initialValues = {};

  useEffect(() => {
    editDocumentCountiesDispatch({ projectId: details.project.id, documentId: details.id });

    // eslint-disable-next-line
    }, []);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  if (editDocumentCountiesSelector && editDocumentCountiesSelector.length > 0) {
    editDocumentCountiesSelector.forEach((county) => {
      counties.push({ value: county.id.toString(), label: county.name });
    });
    initialValues.counties = counties;
  }

  const handleClose = () => {
    setOpen(false);
    closeDialog();
  };

  const submit = () => {
    // eslint-disable-next-line no-console
    console.log('call saga to update counties');
  };

  return (
    <Dialog
      open={open}
      maxWidth={'sm'}
      style={{ zIndex: 3000 }}
      fullWidth
      id={'dialogId'}
    >
      <ReduxForm
        form={'documentCountiesDialog'}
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
              <h1>Edit Counties</h1>
            </Grid>
          </Grid>
          <FieldReactSelect
            {...schema.county.county}
            isMulti
            options={countiesSelector}
            styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
          />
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
              Save
            </Button>
          </ButtonRow>
        </DialogContent>
      </ReduxForm>
    </Dialog>
  );
};

DocumentCountyDialog.propTypes = {
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  countiesSelector: T.array,
  editDocumentCountiesSelector: T.array,
  editDocumentCountiesDispatch: T.func.isRequired,
  details: T.object.isRequired,
};

DocumentCountyDialog.defaultProps = {
  countiesSelector: null,
  editDocumentCountiesSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  editDocumentCountiesSelector: selectors.getEditDocumentCounties(),
  countiesSelector: selectors.getCounties(),
});

export const mapDispatchToProps = (dispatch) => ({
  editDocumentCountiesDispatch: (params) => dispatch(actions.getEditDocumentCounties(params)),
});

const usingRouter = withRouter(DocumentCountyDialog);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
