import React from 'react';
import { Text } from 'react-native';
import * as Animatable from 'react-native-animatable';

const AppText = ({ Title, animation, duration, style, ...props }) => {
  return (
    <Animatable.Text
      animation={animation}
      allowFontScaling={false} // 🔥 main requirement
      style={style}
      duration={duration}
      {...props}
    >
      {Title}
    </Animatable.Text>
  );
};

export default AppText;
