import {
  StyleSheet,
  View,
  Alert,
  FlatList,
  TouchableOpacity,
  Linking,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {CTBackground, CTSafeAreaView} from '../../components';
import CONSTANTS from '../../utils/constants';
import CTLabel from '../../components/CTLabel';
import CTImage from '../../components/CTImage';
import {useNavigation} from '@react-navigation/native';
import {DummyProfile, Forward} from '../../assets';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import {deleteAllPrefs} from '../../utils/storage';
import {RouteNames} from '../../utils/routesName';

const Profile = () => {
  const navigation = useNavigation();
  const [userDetail, setUserDetail] = useState(null);
  const settingsData = [
    {
      id: 1,
      name: 'Profile Settings',
    },
    {
      id: 2,
      name: 'Privacy Policy',
    },
    {
      id: 3,
      name: 'Logout',
    },
    {
      id: 4,
      name: 'Delete Account',
    },
    {
      id: 5,
      name: 'Feedback',
    },
  ];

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

  const onPressLogout = () => {
    Alert.alert(CONSTANTS.TEXT.ALERT_TITLE, CONSTANTS.TEXT.LOGOUT_MESSAGE, [
      {
        text: CONSTANTS.TEXT.NO,
        style: 'cancel',
      },
      {
        text: CONSTANTS.TEXT.YES,
        style: 'destructive',
        onPress: () => {
          logout();
        },
      },
    ]);
  };

  const logout = async () => {
    if (auth().currentUser) {
      auth()
        .signOut()
        .then(async () => {
          console.log('User signed out!');
          navigateToLogin();
        })
        .catch(error => console.log(error));
    }
  };

  const onPressDeleteAccount = () => {
    Alert.alert(
      CONSTANTS.TEXT.ALERT_TITLE,
      CONSTANTS.TEXT.DELETE_ACCOUNT_MESSAGE,
      [
        {
          text: CONSTANTS.TEXT.NO,
          style: 'cancel',
        },
        {
          text: CONSTANTS.TEXT.YES,
          style: 'destructive',
          onPress: () => {
            onDeleteAccount();
          },
        },
      ],
    );
  };

  const onDeleteAccount = async () => {
    if (auth().currentUser) {
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.USERS)
        .doc(auth()?.currentUser?.uid)
        .delete()
        .then(async () => {
          navigateToLogin();
        })
        .catch(error => console.log(error));
    }
  };

  const navigateToLogin = async () => {
    await deleteAllPrefs();
    navigation.reset({
      index: 0,
      routes: [{name: RouteNames.LOGIN}],
    });
  };

  const renderItem = ({item, index}) => {
    return (
      <>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onClick(index)}
          style={styles.itemContainer}>
          <View style={styles.iconContainer}>
            {/* {item.icon} */}
            <CTLabel
              text={item.name}
              fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
              fontSize={CONSTANTS.THEME.typography.fontSizes['2xl']}
            />
          </View>
          <CTImage
            src={Forward}
            imageStyle={styles.editImageStyle}
            onHandlePress={() => onClick(index)}
          />
        </TouchableOpacity>
        <View style={styles.dividerStyle} />
      </>
    );
  };

  const onPressPrivacyPolicy = async url => {
    await Linking.openURL(url);
  };

  const onPressFeedback = async () => {
    try {
      await Linking.openURL('mailto:feedback@keenan.dev');
    } catch (error) {
      console.log('Unable to open mail client: ', error);
    }
  };

  const onClick = index => {
    switch (index) {
      case 0:
        navigation.navigate(RouteNames.PROFILE_SETTINGS);
        break;
      case 1:
        onPressPrivacyPolicy(CONSTANTS.API.PRIVACY_POLICY_URL);
        break;
      case 2:
        onPressLogout();
        break;
      case 3:
        onPressDeleteAccount();
        break;
      case 4:
        onPressFeedback();
        break;
    }
  };

  return (
    <CTBackground backgroundColor={CONSTANTS.THEME.colors.DARK_BLUE}>
      <CTSafeAreaView>
        <View style={styles.headerStyle}>
          <CTImage
            src={
              userDetail?.photo_url
                ? {uri: userDetail?.photo_url}
                : DummyProfile
            }
            imageStyle={styles.imageStyle}
            onHandlePress={() => {}}
          />
          <CTLabel
            text={'Accounts'}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes['3xl']}
            customStyle={{marginStart: 20}}
          />
        </View>

        <FlatList
          contentContainerStyle={{
            padding: CONSTANTS.THEME.size.xxl,
          }}
          data={settingsData}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
        />
      </CTSafeAreaView>
    </CTBackground>
  );
};

export default Profile;

const styles = StyleSheet.create({
  headerStyle: {
    flexDirection: 'row',
    marginHorizontal: CONSTANTS.THEME.size.xxl,
    justifyContent: 'flex-start',
  },
  imageStyle: {
    width: 50,
    height: 50,
    borderRadius: 50,
  },
  editImageStyle: {
    width: 20,
    height: 20,
  },
  dividerStyle: {
    backgroundColor: CONSTANTS.THEME.colors.TEXT_COLOR,
    height: 0.5,
    width: '100%',
  },
  itemContainer: {
    flexDirection: 'row',
    paddingVertical: CONSTANTS.THEME.size.xxl,
    alignItems: 'center',
    justifyContent: 'space-between',
    // paddingHorizontal: CONSTANTS.THEME.size.xxl,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
