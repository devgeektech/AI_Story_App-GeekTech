import {ImageBackground, StyleSheet, Image, View, Platform} from 'react-native';
import React from 'react';
import {AppleLogo, BackgroundImage, GoogleLogo, Logo} from '../../assets';
import {CTSafeAreaView} from '../../components';
import CONSTANTS from '../../utils/constants';
import CTLabel from '../../components/CTLabel';
import CTButton from '../../components/CTButton';
import {useNavigation} from '@react-navigation/native';
import {appleLogin, googleLogin} from '../../utils/socialLogin';
import {RouteNames} from '../../utils/routesName';
import {setPrefsValue} from '../../utils/storage';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const Login = () => {
  const navigation = useNavigation();
  const isUserAgeExist = uid => {
    firestore()
      .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
      .doc(uid)
      .onSnapshot(documentSnapshot => {
        let data = documentSnapshot?.data();
        if (data) {
          if (data?.age) {
            setTimeout(() => {
              navigation.reset({
                index: 0,
                routes: [{name: RouteNames.BOTTOM_BAR}],
              });
            }, 500);
          } else {
            setTimeout(() => {
              navigation.navigate(RouteNames.PERSONAL_INFO, {
                uid: data?.uid,
              });
            }, 500);
          }
        }
      });
  };

  const navigateUser = async token => {
    let name = auth().currentUser.displayName;
    let email = auth().currentUser.email;
    let uid = auth().currentUser.uid;
    let user = {
      name: name,
      email: email,
      uid: uid,
      photo_url: auth().currentUser.photoURL,
    };

    if (auth().currentUser) {
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
        .doc(uid)
        .get()
        .then(async documentSnapshot => {
          if (documentSnapshot?.exists) {
            await firestore()
              .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
              .doc(uid)
              .update(user)
              .then(data => {
                setPrefsValue(CONSTANTS.STORAGE.ISLOGGED, 'true');
                setPrefsValue(CONSTANTS.STORAGE.TOKEN, token);
                isUserAgeExist(uid);
              })
              .catch(error => console.log(error));
          } else {
            if (auth().currentUser) {
              let newUser = {...user, created_time: new Date()};
              await firestore()
                .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
                .doc(uid)
                .set(newUser)
                .then(data => {
                  setPrefsValue(CONSTANTS.STORAGE.ISLOGGED, 'true');
                  setPrefsValue(CONSTANTS.STORAGE.TOKEN, token);
                  isUserAgeExist(uid);
                })
                .catch(error => console.log(error));
            }
          }
        })
        .catch(error => console.log(error));
    }
  };

  return (
    <ImageBackground style={styles.imgBackground} source={BackgroundImage}>
      <View style={styles.backgroundContainer}>
        <CTSafeAreaView style={styles.imgBackground}>
          <Image source={Logo} style={styles.logoImage} />
          <View style={styles.container}>
            <CTLabel
              text={CONSTANTS.TEXT.CREATE_AN_ACCOUNT}
              fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
              customStyle={styles.createAccount}
            />
            <View
              style={{
                marginTop: CONSTANTS.THEME.size.BUTTON_HEIGHT,
                marginHorizontal: CONSTANTS.THEME.size.xxl,
              }}>
              {Platform.OS === 'ios' && (
                <CTButton
                  text={CONSTANTS.TEXT.CONTINUE_WITH_APPLE}
                  backgroundColor={CONSTANTS.THEME.colors.TEXT_COLOR}
                  fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
                  onHandlePress={() => {
                    appleLogin(async token => {
                      navigateUser(token);
                    }).catch(error => console.log(error));
                  }}
                  textColor={CONSTANTS.THEME.colors.BLACK_COLOR}
                  leftIcon={
                    <Image style={styles.googleLogo} source={AppleLogo} />
                  }
                  customStyle={styles.button}
                />
              )}

              <CTButton
                text={CONSTANTS.TEXT.CONTINUE_WITH_GOOGLE}
                backgroundColor={CONSTANTS.THEME.colors.TRANSPARENT}
                fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
                onHandlePress={() => {
                  googleLogin(async token => {
                    navigateUser(token);
                  }).catch(error => console.log(error));
                }}
                leftIcon={
                  <Image style={styles.googleLogo} source={GoogleLogo} />
                }
                customStyle={styles.button}
              />
            </View>
          </View>
        </CTSafeAreaView>
      </View>
    </ImageBackground>
  );
};

export default Login;

const styles = StyleSheet.create({
  imgBackground: {flex: 1},
  container: {
    justifyContent: 'center',
    width: '100%',
  },
  backgroundContainer: {backgroundColor: 'rgba(0,0,0,0.5)', flex: 1},
  logoImage: {marginTop: CONSTANTS.THEME.size.xl, alignSelf: 'center'},
  button: {
    borderWidth: 1,
    borderColor: CONSTANTS.THEME.colors.TEXT_COLOR,
    borderRadius: CONSTANTS.THEME.size.BUTTON_HEIGHT / 2,
    marginTop: CONSTANTS.THEME.size.xl,
  },
  googleLogo: {height: 25, width: 25},
  createAccount: {textAlign: 'center'},
});
