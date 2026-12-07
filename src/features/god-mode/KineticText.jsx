import React from 'react';
// Compatibility wrapper: all labels stay intact, including during God Mode.
export const KineticText=React.memo(function KineticText({text,className=''}){return <span className={className||undefined}>{text}</span>});
