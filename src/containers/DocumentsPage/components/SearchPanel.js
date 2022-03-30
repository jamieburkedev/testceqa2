import React from 'react';
import { Button, ButtonRow, FieldInput } from 'state-template';
import T from 'prop-types';
import searchSchema from './schema';

export const SearchPanel = (props) => {
  const {
    resetForm,
    projectSearchDisableState,
    schSearchDisableState,
  } = props;

  return (
    <>
      <div>
        <div>
          <div className={'searchBorder'} style={{ backgroundColor: '#e6e6e6', padding: '10px' }}>
            Note: The documents searched will be only for the documents you created
            <div className={'row'}>
              <div className={'col-md-6'}>
                <FieldInput
                  {...searchSchema.sch}
                  disabled={schSearchDisableState}
                />
              </div>
              <div className={'col-md-6'}>
                <FieldInput
                  {...searchSchema.project}
                  disabled={projectSearchDisableState}
                />
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <ButtonRow>
                <Button
                  text={'Clear'}
                  className={'btn-custom-teal-outline'}
                  onClick={resetForm}
                />

                <Button
                  text={'Search'}
                  className={'btn-custom-teal-outline'}
                  type={'submit'}
                />
              </ButtonRow>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

SearchPanel.propTypes = {
  options: T.array,
  resetForm: T.func.isRequired,
  projectSearchDisableState: T.bool,
  schSearchDisableState: T.bool,
};

SearchPanel.defaultProps = {
  options: {},
  projectSearchDisableState: false,
  schSearchDisableState: false,
};

export default SearchPanel;
