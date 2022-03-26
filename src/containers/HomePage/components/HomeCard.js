import React from 'react';
import { LinkButton } from 'state-template';
import * as T from 'prop-types';

export const HomeCard = (props) => {
  const {
    backgroundImage,
    title,
    linkText,
    link,
    text,
    backgroundImageSize,
  } = props;

  return (
    <div className={'homeCard'} style={{ backgroundImage: `url(${backgroundImage})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: `${backgroundImageSize}` }}>
      <h2 className={'card-title'}>{title}</h2>
      <p className={'card-text'}>
        {text}
      </p>
      <div className={'homeCardButton'} align={'center'} style={{ right: '110px', left: '110px' }}>
        <LinkButton className={'btn-lg btn-custom-teal-outline'} text={linkText} href={link} />
      </div>
    </div>
  );
};

HomeCard.propTypes = {
  backgroundImage: T.string.isRequired,
  title: T.string.isRequired,
  link: T.string.isRequired,
  linkText: T.string.isRequired,
  text: T.string.isRequired,
  backgroundImageSize: T.string.isRequired,
};

export default HomeCard;
