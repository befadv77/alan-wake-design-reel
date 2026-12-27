import {registerRoot} from 'remotion';
import React from 'react';
import {Composition} from 'remotion';
import {Reel} from './Reel';
const Root:React.FC=()=><Composition id="Reel" component={Reel} durationInFrames={1040} fps={30} width={1080} height={1920}/>;
registerRoot(Root);
