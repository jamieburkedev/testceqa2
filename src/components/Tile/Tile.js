import React from 'react';
import T from 'prop-types';
import { LinkButton } from 'state-template';

export const Tile = ({
  icon,
  title,
  url,
  count,
}) => {
  const TempIcon = icon;

  return (
    <LinkButton
      to={url}
      // style={{ backgroundColor: '#e6f7ff' }}
      className={'tile'}
    >
      <div style={{ height: '150px', width: '250px' }}>
        <div style={{ paddingLeft: '15%', paddingRight: '15%', paddingTop: '10%' }}>
          <TempIcon
            style={{ fontSize: 60 }}
          />
          <div className={'card-title'} style={{ fontSize: '20px' }}>{title}</div>
        </div>
        <div align={'center'}>
          <p className={'card-text'} style={{ fontSize: '40px' }}><strong>{count}</strong></p>
        </div>
      </div>

    </LinkButton>
  );
};

Tile.propTypes = {
  icon: T.object.isRequired,
  title: T.string.isRequired,
  url: T.string.isRequired,
  count: T.number,
};

Tile.defaultProps = {
  count: null,
};

export default Tile;
