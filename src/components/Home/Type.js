import React from 'react';
import Typewriter from 'typewriter-effect';
import { profile } from '../../data/portfolio';

function Type() {
  return (
    <Typewriter
      options={{
        strings: profile.roles,
        autoStart: true,
        loop: true,
        deleteSpeed: 45,
        delay: 60,
      }}
    />
  );
}

export default Type;
