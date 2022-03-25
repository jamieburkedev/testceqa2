import React from 'react';
import { shallow } from 'enzyme';
import Form from './Form';

import reducer from 'redux/reducer';
import saga from 'redux/saga';
import { configureStore } from 'state-template';

const reducers = {
  reducer,
};

const sagas = [
  saga,
];

const store = configureStore({
  reducers,
  sagas,
});

const props = {
  resetForm: jest.fn(),
  refresh: 0.3242432442,
  store: store,
  formValues: {},
};

let wrapper;

describe('Form', () => {
  beforeEach(() => {
    wrapper = shallow(<Form {...props} />);
  });

  it('should render correctly', () => {
    expect(wrapper).toMatchSnapshot();
  });
});
