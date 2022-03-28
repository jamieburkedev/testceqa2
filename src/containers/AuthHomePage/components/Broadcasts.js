import React, { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import T from 'prop-types';

const Broadcasts = (props) => {
  const {
    broadcast,
  } = props;

  const [show, setShow] = useState(true);

  const closeAlert = () => {
    setShow(false);
    sessionStorage.setItem(`broadcast_${broadcast.id}`, 'acknowledged');
  };

  if (show) {
    return (
      <Alert variant={'warning'} onClose={closeAlert} dismissible>
        <div key={broadcast.id}>
          <Alert.Heading>{broadcast.title}</Alert.Heading>
          <p>{broadcast.body}</p>
        </div>
      </Alert>
    );
  }
  return null;
};

Broadcasts.propTypes = {
  broadcast: T.object.isRequired,
};

Broadcasts.defaultProps = {

};

export default Broadcasts;
