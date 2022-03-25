import React from 'react';
import { shallow } from 'enzyme';

import { DataPage } from './DataPage';
import DataContent from './components/DataContent'
const props = {};

let wrapper;
describe('DataPage', () => {
  beforeEach(() => {
    wrapper = shallow(<DataPage {...props} />);
  });

  it('should render DataContent', () => {
    expect(wrapper.find(DataContent).length).toBe(1);
  });
});
