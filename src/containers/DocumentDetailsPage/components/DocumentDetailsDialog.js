import React, { useEffect, useState, Component } from 'react';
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
import schema from '../../../schema/schema';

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

export const DocumentDetailsDialog = (props) => {
  const {
    display,
    closeDialog,
    organizationsSelector,
  } = props;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  const handleClose = () => {
    setOpen(false);
    closeDialog('documentDetailsDialog');
  };

  return (
    <ReduxForm
      form={'documentDetailsDialog'}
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

        {/* <DialogTitle
                    id={'scroll-dialog-title'}
                >
                    {'Document Details'}
                </DialogTitle> */}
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
                isMulti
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
                options={[]}
              />
            </div>
            <div className={'col-md-7'}>
              <FieldReactSelect
                {...schema.document.documentSubType}
                options={[]}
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
                                    // {...documentSchema.description}
                                    // onChange={(event) => setNumDocumentDescriptionCharactersState(event.target.value.length)}
                  maxLength={schema.document.title.length}
                />
                {/* <div style={{ fontSize: '80%', fontWeight: '400', marginTop: '-13px', paddingBottom: '9px' }}>
                        {MAX_DESCRIPTION_LENGTH - numDocumentDescriptionCharactersState}
                        {' '}
                    characters left
                    </div> */}
              </div>
            </div>
          </div>
          <div className={'row'}>
            <div className={'col-md-12'}>
              <FieldInput
                {...schema.document.description}
                                // onChange={(event) => setNumDocumentDescriptionCharactersState(event.target.value.length)}
                maxLength={schema.document.description.length}
              />
              {/* <div style={{ fontSize: '80%', fontWeight: '400', marginTop: '-13px', paddingBottom: '9px' }}>
                        {MAX_DESCRIPTION_LENGTH - numDocumentDescriptionCharactersState}
                        {' '}
                    characters left
                    </div> */}
            </div>
          </div>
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
};

DocumentDetailsDialog.defaultProps = {
  organizationsSelector: [],
};

export const mapStateToProps = createStructuredSelector({
  documentTypesSelector: selectors.getDocumentTypes(),
  organizationsSelector: selectors.getOrganizations(),
});

const usingRouter = withRouter(DocumentDetailsDialog);
const usingRedux = connect(mapStateToProps, null)(usingRouter);
export default usingRedux;
