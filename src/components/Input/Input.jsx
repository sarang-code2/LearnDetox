import React, {forwardRef} from 'react';
import {styles} from './InputStyle';
import {Text, TextInput, View} from 'react-native';

const Input = forwardRef(({label, testID, ...props}, ref) => {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        ref={ref}
        style={styles.input}
        testID={testID}
        placeholderTextColor="#C8C8C8"
        {...props}
      />
    </View>
  );
});

Input.displayName = 'Input';

export default Input;
