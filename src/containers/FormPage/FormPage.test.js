import React from 'react';
import { shallow } from 'enzyme';
import FormPage from './FormPage';
import { Page } from 'state-template';

const props = {};

let wrapper;
describe('FormPage', () => {
  beforeEach(() => {
    wrapper = shallow(<FormPage {...props} />);
  });

  it('should render Page', () => {
    expect(wrapper.find(Page).length).toBe(1);
  });
});
