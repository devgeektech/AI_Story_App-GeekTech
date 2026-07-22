import React, {useRef, useState} from 'react';
import {
  StyleSheet,
  Modal,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import CTLabel from '../CTLabel';
import CONSTANTS from '../../utils/constants';
import CTButton from '../CTButton';

const CTChangeText = ({isVisible, label, title, callback}) => {
  const textInput = useRef();
  const [value, setValue] = useState('');
  return (
    <Modal
      visible={isVisible}
      style={{flex: 1}}
      transparent={true}
      animationType={'fade'}>
      <TouchableOpacity
        style={styles.mainContainer}
        activeOpacity={0.9}
        onPress={() => {
          callback();
        }}>
        <View style={styles.subContainer}>
          <CTLabel
            text={label}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
            customStyle={{paddingVertical: CONSTANTS.THEME.size.xxl}}
          />
          <TextInput
            placeholder={title}
            keyboardType={
              label == CONSTANTS.TEXT.YOUR_AGE ? 'number-pad' : 'default'
            }
            selectionColor={CONSTANTS.THEME.colors.DARK_BLUE}
            ref={textInput}
            onChangeText={text => {
              setValue(text);
            }}
            style={styles.textInput}
          />
          <CTButton
            text={CONSTANTS.TEXT.UPDATE}
            backgroundColor={CONSTANTS.THEME.colors.PRIMARY_COLOR}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.Regular}
            onHandlePress={() => {
              callback(value);
            }}
            customStyle={styles.button}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CONSTANTS.THEME.colors.MODAL_BACKGROUND,
  },
  subContainer: {
    width: '90%',
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: CONSTANTS.THEME.colors.DARK_BLUE,
    marginHorizontal: '5%',
    borderRadius: 10,
  },
  textInput: {
    height: CONSTANTS.THEME.size.BUTTON_HEIGHT,
    width: '100%',
    backgroundColor: CONSTANTS.THEME.colors.TEXT_COLOR,
    borderRadius: 55,
    color: CONSTANTS.THEME.colors.DARK_BLUE,
    paddingHorizontal: CONSTANTS.THEME.size.xxl,
    fontFamily: CONSTANTS.THEME.typography.fontFamily.Regular,
    fontSize: CONSTANTS.THEME.typography.fontSizes.md,
  },
  button: {
    width: CONSTANTS.THEME.size.WIDTH * 0.6,
    borderRadius: CONSTANTS.THEME.size.xl,
    height: 44,
    alignSelf: 'center',
    marginVertical: CONSTANTS.THEME.size.xxl,
  },
});

export default CTChangeText;
