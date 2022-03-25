import React from 'react';
import { shallow } from 'enzyme';
import { Page } from 'state-template';
import HelpPage from './HelpPage';

const props = {};

let wrapper;
describe('HelpPage', () => {
  beforeEach(() => {
    wrapper = shallow(<HelpPage {...props} />);
  });

  it('should render content', () => {
    expect(wrapper.find('ul').length).toBe(1);
  });
});
