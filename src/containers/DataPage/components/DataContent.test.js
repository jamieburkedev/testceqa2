import React from 'react';
import { shallow } from 'enzyme';
import DataContent from './DataContent'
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
  exampleData: [
    { id: 1, value: 'v1' },
    { id: 2, value: 'v2' },
  ],
  lastFetched: 1234567,
  getExampleData: jest.fn(),
  refresh: 0.3242432442,
  store: store,
};

let wrapper;

describe('DataContent', () => {
  beforeEach(() => {
    wrapper = shallow(<DataContent {...props} />);
  });

  it('should render', () => {
    expect(wrapper).toMatchSnapshot();
  });
});
