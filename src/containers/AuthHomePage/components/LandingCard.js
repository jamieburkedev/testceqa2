import React from 'react';
import T from 'prop-types';
import Tile from '../../../components/Tile';

const LandingCard = (props) => {
  const {
    icon,
    title,
    url,
    description,
  } = props;

  return (
    <div className={'row'} style={{ paddingLeft: '15%', paddingRight: '15%', paddingBottom: '20px' }}>
      <div className={'col-md-5'} style={{ textAlign: 'center' }}>
        <Tile
          icon={icon}
          title={title}
          url={url}
        />
      </div>
      <div className={'col-md-2'} />
      <div className={'col-md-5  justify-content-center'} style={{ paddingLeft: '65px', margin: 'auto 0px', width: '350px' }}>
        {description}
      </div>
    </div>
  );
};

LandingCard.propTypes = {
  icon: T.object.isRequired,
  title: T.string.isRequired,
  url: T.string.isRequired,
  description: T.string.isRequired,
};

export default LandingCard;
