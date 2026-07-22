import {StyleSheet, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {CTBackground, CTSafeAreaView} from '../../components';
import CONSTANTS from '../../utils/constants';
import CTLabel from '../../components/CTLabel';
import CTImage from '../../components/CTImage';
import {useNavigation} from '@react-navigation/native';
import {Back, DummyProfile, Edit, Forward} from '../../assets';
import CTAccountOptions from '../../components/CTAccountOptions';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import CTChangeText from '../../components/CTChangeText';

const ProfileSettings = () => {
  const navigation = useNavigation();
  const [userDetail, setUserDetail] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [isAgeEdit, setAgeEdit] = useState(false);
  const [photoUri, setPhotoUri] = useState(''); //For profile image change

  useEffect(() => {
    getUserProfile();
  }, []);

  const getUserProfile = async () => {
    if (auth().currentUser) {
      let uid = auth().currentUser.uid;
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
        .doc(uid)
        .get()
        .then(documentSnapshot => {
          if (documentSnapshot?.exists) {
            setUserDetail(documentSnapshot?.data());
          }
        })
        .catch(error => console.log(error));
    }
  };

  //For the profile image
  const onPressProfile = async type => {
    try {
      if (type == 'camera') {
        launchCamera(
          {
            mediaType: 'photo',
          },
          response => {
            if (response.didCancel) {
              return;
            }
            console.log('response>>>', response);
            const {uri} = response.assets[0];
            console.log('uri>>>', uri);
          },
        );
      } else {
        launchImageLibrary(
          {
            mediaType: 'photo',
          },
          response => {
            if (response.didCancel) {
              return;
            }
            const {uri} = response.assets[0];
            console.log('uri>>>', uri);
          },
        );
      }
    } catch (err) {}
  };

  const updateProfile = async value => {
    let currentUser = auth().currentUser;
    let userInfo = isAgeEdit
      ? {
          age: value,
        }
      : {
          name: value,
        };
    await firestore()
      .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
      .doc(currentUser.uid)
      .update(userInfo)
      .then(() => {
        console.log('User updated!');
        getUserProfile();
      })
      .catch(error => console.log(error));
  };

  return (
    <CTBackground backgroundColor={CONSTANTS.THEME.colors.DARK_BLUE}>
      <CTSafeAreaView>
        <View style={styles.headerStyle}>
          <CTImage
            src={Back}
            imageStyle={styles.imageStyle}
            onHandlePress={async () => {
              navigation.goBack();
            }}
          />

          <CTImage
            src={
              userDetail?.photo_url
                ? {uri: userDetail?.photo_url}
                : DummyProfile
            }
            imageStyle={styles.imageStyle}
            onHandlePress={() => {}}
          />
        </View>
        <CTLabel
          text={'Profile'}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          fontSize={CONSTANTS.THEME.typography.fontSizes['4xl']}
          customStyle={{marginStart: 20, marginTop: '10%'}}
        />

        <CTAccountOptions
          title={CONSTANTS.TEXT.CHANGE_NAME}
          description={userDetail?.name}
          image={Forward}
          onHandlePress={() => {
            setAgeEdit(false);
            setShowDialog(true);
          }}
        />

        <CTAccountOptions
          title={CONSTANTS.TEXT.YOUR_AGE}
          image={Edit}
          description={userDetail?.age}
          onHandlePress={() => {
            setAgeEdit(true);
            setShowDialog(true);
          }}
        />

        <CTChangeText
          isVisible={showDialog}
          label={
            isAgeEdit ? CONSTANTS.TEXT.YOUR_AGE : CONSTANTS.TEXT.CHANGE_NAME
          }
          title={isAgeEdit ? userDetail?.age : userDetail?.name}
          callback={text => {
            setShowDialog(false);
            if (text) {
              updateProfile(text);
            }
          }}
        />
      </CTSafeAreaView>
    </CTBackground>
  );
};

export default ProfileSettings;

const styles = StyleSheet.create({
  headerStyle: {
    flexDirection: 'row',
    marginHorizontal: 20,
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: 50,
    height: 50,
    borderRadius: 50,
  },
});
