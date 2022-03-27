import React from 'react';
import { LinkButton } from 'state-template';

export const SignInButton = () => (
  <LinkButton className={'btn'} style={{ paddingLeft: '5px', paddingRight: '5px', fontSize: '100%', fontWeight: '100', color: 'white', marginBottom: '3px' }} variant={'primary'} text={'Sign in'} to={'/sign-in'} />
);

export default SignInButton;
