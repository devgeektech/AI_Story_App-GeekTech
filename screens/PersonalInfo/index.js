import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {CTBackground, CTDropdownList, CTSafeAreaView} from '../../components';
import CONSTANTS from '../../utils/constants';
import CTLabel from '../../components/CTLabel';
import CTButton from '../../components/CTButton';
import {RouteNames} from '../../utils/routesName';
import {useNavigation} from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const PersonalInfo = ({route}) => {
  const [selectedGender, setGender] = useState(null);
  const [age, setAge] = useState('');
  const navigation = useNavigation();
  const uid = route?.params?.uid;

  const textInput = useRef();
  const gender = [
    {id: 1, label: 'Male'},
    {id: 2, label: 'Female'},
  ];

  const updateUserInfo = async () => {
    if (age.trim() == '') {
      alert('Please enter age');
      return;
    }
    let currentUser = auth().currentUser;
    let userInfo = {
      age: age,
      gender: selectedGender?.label ? selectedGender?.label : 'Male',
    };
    if (uid == currentUser.uid) {
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
        .doc(uid)
        .update(userInfo)
        .then(() => {
          console.log('User updated!');
          navigateToHome();
        })
        .catch(error => console.log(error));
    }
  };

  const navigateToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{name: RouteNames.BOTTOM_BAR}],
    });
  };

  return (
    <CTBackground>
      <CTSafeAreaView>
        <ScrollView
          scrollEnabled={false}
          keyboardShouldPersistTaps="handled"
          style={styles.scrollContainer}>
          <CTLabel
            text={'Your Gender'}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
            customStyle={{paddingVertical: CONSTANTS.THEME.size.xxl}}
          />
          <View style={styles.dropdownContainer}>
            <CTDropdownList
              label={'Select an option'}
              data={gender}
              onSelect={setGender}
            />
          </View>
          <CTLabel
            text={CONSTANTS.TEXT.YOUR_AGE}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
            customStyle={{paddingVertical: CONSTANTS.THEME.size.xxl}}
          />
          <TextInput
            placeholder="X Year (numeric)"
            keyboardType="number-pad"
            selectionColor={CONSTANTS.THEME.colors.DARK_BLUE}
            ref={textInput}
            onChangeText={text => {
              setAge(text);
            }}
            maxLength={2}
            style={styles.textInput}
          />
        </ScrollView>
        <View style={styles.spacer} />
        <CTButton
          text={CONSTANTS.TEXT.NEXT}
          backgroundColor={CONSTANTS.THEME.colors.PRIMARY_COLOR}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          onHandlePress={() => {
            updateUserInfo();
          }}
          customStyle={styles.button}
        />
        {/* Skip */}
        <TouchableOpacity
          style={styles.skipButton}
          activeOpacity={0.8}
          onPress={() => {
            navigateToHome();
          }}>
          <CTLabel
            text={CONSTANTS.TEXT.SKIP}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
            color={CONSTANTS.THEME.colors.GREY_TEXT_COLOR}
            customStyle={{paddingVertical: CONSTANTS.THEME.size.xxl}}
          />
        </TouchableOpacity>
      </CTSafeAreaView>
    </CTBackground>
  );
};

export default PersonalInfo;

const styles = StyleSheet.create({
  dropdownContainer: {
    borderRadius: 55,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  scrollContainer: {
    marginTop: CONSTANTS.THEME.size.BUTTON_HEIGHT,
    marginHorizontal: 22,
  },
  spacer: {flex: 1},
  textInput: {
    height: CONSTANTS.THEME.size.BUTTON_HEIGHT,
    width: '100%',
    backgroundColor: CONSTANTS.THEME.colors.TEXT_COLOR,
    borderRadius: 55,
    paddingHorizontal: CONSTANTS.THEME.size.xxl,
    color: CONSTANTS.THEME.colors.DARK_BLUE,
    fontFamily: CONSTANTS.THEME.typography.fontFamily.Regular,
    fontSize: CONSTANTS.THEME.typography.fontSizes.md,
  },
  button: {
    borderRadius: CONSTANTS.THEME.size.BUTTON_HEIGHT / 2,
    alignSelf: 'center',
    width: '90%',
  },
  skipButton: {
    alignSelf: 'center',
    paddingHorizontal: CONSTANTS.THEME.size.xxl,
    marginBottom: CONSTANTS.THEME.size.BUTTON_HEIGHT,
  },
});
