import React from 'react';
import { shallow } from 'enzyme';
import { Page } from 'state-template';
import { HomePage } from './HomePage';

const props = {};

let wrapper;
let instance;
describe('HomePage', () => {
  beforeEach(() => {
    wrapper = shallow(<HomePage {...props} />);
  });

  it('should render HomePage', () => {
    // console.log(wrapper.find(Page).length);
    expect(wrapper.find(Page).length).toBe(1);
  });

  // it('should render correctly', () => {
  //   expect(wrapper.find('p').length).toBe(1);
  // });
});
