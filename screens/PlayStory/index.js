import {
  ScrollView,
  StyleSheet,
  BackHandler,
  View,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {CTBackground, CTSafeAreaView} from '../../components';
import CTLabel from '../../components/CTLabel';
import CONSTANTS from '../../utils/constants';
import CTImage from '../../components/CTImage';
import {
  Back,
  Delete,
  DummyImage,
  DummyPlayer,
  DummyProfile,
  Favorite,
  Pause,
  Play,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import {AudioTrackPlayer} from '../../utils/AudioTrackPlayer';
import Emitter from '../../utils/eventEmitter';
import {RouteNames} from '../../utils/routesName';
import CTButton from '../../components/CTButton';
import ImageView from 'react-native-image-viewing';

const PlayStory = ({route}) => {
  const navigation = useNavigation();
  const [storyDetail, setStoryDetail] = useState({});
  const [userDetail, setUserDetail] = useState(null);
  const [playDisable, setPlayDisable] = useState(false);
  const [showImageView, setImageView] = useState(false);
  const storyId = route?.params?.storyId;
  const navigationFrom = route?.params?.navigationFrom;
  const {
    onPlay,
    onReset,
    onPlayPausePress,
    addAudioToTrackPlayer,
    secondsToHHMMSS,
    playProgress,
    isPlaying,
  } = AudioTrackPlayer();

  useEffect(() => {
    getStoryDetail(storyId);
    getUserProfile();
    const backAction = async () => {
      onPressBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    Emitter.on(CONSTANTS.EVENTS.STOP_PLAYING, async () => {
      await onReset();
    });
    return () => {
      Emitter.off(CONSTANTS.EVENTS.STOP_PLAYING);
    };
  }, []);

  useEffect(() => {
    if (playProgress.position > 3) {
      setPlayDisable(false);
    }
  }, [playProgress.position]);

  const getImageList = () => {
    let item = storyDetail?.imageId
      ? storyDetail?.imageId.length > 0
        ? {
            uri: `${CONSTANTS.API.BASE_URL}${CONSTANTS.API.IMAGES}${storyDetail?.imageId}.png`,
          }
        : null
      : null;
    let list = item?.uri ? [item] : [];
    return list;
  };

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

  const createStoryTrack = async () => {
    await onReset();
    // Add a track to the queue
    if (storyDetail != null) {
      await addAudioToTrackPlayer({
        id: `${storyDetail?.fileId}`,
        url: `${CONSTANTS.API.BASE_URL}${
          storyDetail?.fileId?.length > 0 ? storyDetail?.fileId : ''
        }.wav`,
        title: `${storyDetail.title}`,
        artist: 'Track Artist',
        artwork: `${CONSTANTS.API.BASE_URL}${CONSTANTS.API.IMAGES}${storyDetail?.imageId}.png`,
      });
      // Start playing it
      await onPlay();
    }
  };

  const getStoryDetail = async storyId => {
    if (auth().currentUser) {
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.STORIES)
        .doc(storyId)
        .get()
        .then(documentSnapshot => {
          if (documentSnapshot?.exists) {
            setStoryDetail(documentSnapshot?.data());
            // createStoryTrack();
          }
        })
        .catch(error => console.log(error));
    }
  };

  const onPressDeleteStory = storyId => {
    Alert.alert(
      CONSTANTS.TEXT.ALERT_TITLE,
      CONSTANTS.TEXT.DELETE_STORY_MESSAGE,
      [
        {
          text: CONSTANTS.TEXT.NO,
          style: 'cancel',
        },
        {
          text: CONSTANTS.TEXT.YES,
          style: 'destructive',
          onPress: () => {
            onPressDelete(storyId);
          },
        },
      ],
    );
  };

  const onPressDelete = async storyId => {
    if (auth().currentUser) {
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.STORIES)
        .doc(storyId)
        .delete()
        .then(async () => {
          Emitter.emit(CONSTANTS.EVENTS.REFRESH_HOME);
          // Stop playing it
          await onReset();
          navigation.goBack();
        })
        .catch(error => console.log(error));
    }
  };

  const onPressBack = async () => {
    // Stop playing it
    await onReset();
    if (navigationFrom == CONSTANTS.EVENTS.CREATE_STORY) {
      navigation.reset({
        index: 0,
        routes: [{name: RouteNames.HOME}],
      });
    } else {
      navigation.goBack();
    }
  };

  const getTimer = () => {
    let position = secondsToHHMMSS(Math.floor(playProgress.position || 0));
    let duration =
      playProgress.duration == 0
        ? ''
        : `/${secondsToHHMMSS(Math.floor(playProgress.duration || 0))}`;
    return position + duration;
  };

  const onPressReportStory = storyId => {
    Alert.alert(
      CONSTANTS.TEXT.ALERT_TITLE,
      CONSTANTS.TEXT.REPORT_STORY_MESSAGE,
      [
        {
          text: CONSTANTS.TEXT.NO,
          style: 'cancel',
        },
        {
          text: CONSTANTS.TEXT.YES,
          style: 'destructive',
          onPress: () => {
            onReportStory(storyId);
          },
        },
      ],
    );
  };

  const onReportStory = async storyId => {
    if (auth().currentUser) {
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.STORIES)
        .doc(storyId)
        .update({report: true})
        .then(async () => {
          getStoryDetail(storyId);
        })
        .catch(error => console.log(error));
    }
  };

  return (
    <CTBackground>
      <CTSafeAreaView styles={{flexDirection: 'column'}}>
        {/* Cover */}
        <TouchableOpacity
          style={styles.imageContainer}
          activeOpacity={0.8}
          onPress={() => {
            setImageView(true);
          }}>
          <FastImage
            style={styles.image}
            source={
              storyDetail?.imageId
                ? storyDetail?.imageId.length > 0
                  ? {
                      uri: `${CONSTANTS.API.BASE_URL}${CONSTANTS.API.IMAGES}${storyDetail?.imageId}.png`,
                    }
                  : DummyImage
                : DummyImage
            }
            resizeMode={FastImage.resizeMode.cover}
          />
        </TouchableOpacity>
        {/* Back button */}
        <View style={styles.backStyle}>
          <CTImage
            src={Back}
            imageStyle={styles.imageStyle}
            onHandlePress={async () => {
              onPressBack();
            }}
          />
        </View>
        {/* Favorite button */}
        {/* <View style={styles.favoriteStyle}>
          <CTImage
            src={Favorite}
            imageStyle={styles.imageStyle}
            onHandlePress={() => {}}
          />
        </View> */}
        {/* Delete button */}
        <View style={styles.deleteStyle}>
          <CTImage
            src={Delete}
            imageStyle={styles.imageStyle}
            onHandlePress={() => {
              onPressDeleteStory(storyId);
            }}
          />
        </View>

        <CTLabel
          text={CONSTANTS.TEXT.YOUR_STORY}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          fontSize={CONSTANTS.THEME.typography.fontSizes['2xl']}
          customStyle={{marginStart: 20, marginTop: 20}}
        />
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
            text={storyDetail?.title}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes.md}
            customStyle={{
              width: CONSTANTS.THEME.size.WIDTH * 0.6,
              marginHorizontal: CONSTANTS.THEME.size.xl,
            }}
          />
          <CTImage
            src={Play}
            imageStyle={styles.imageStyle}
            disabled={playDisable}
            onHandlePress={() => {
              setPlayDisable(true);
              setTimeout(() => {
                createStoryTrack();
              }, 500);
            }}
          />
        </View>

        <View style={styles.dividerStyle} />

        <View>
          <ScrollView
            style={{flexGrow: Platform.OS == 'android' ? 0.27 : 0.35}}>
            <CTLabel
              text={storyDetail?.storyText}
              fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
              fontSize={CONSTANTS.THEME.typography.fontSizes.sm}
              color={CONSTANTS.THEME.colors.GREY_TEXT_COLOR}
              customStyle={{
                marginHorizontal: CONSTANTS.THEME.size.xl,
                paddingHorizontal: CONSTANTS.THEME.size.xxl,
                paddingBottom: CONSTANTS.THEME.size.HEIGHT * 0.05,
              }}
            />

            <CTButton
              text={CONSTANTS.TEXT.REPORT_BUTTON}
              backgroundColor={CONSTANTS.THEME.colors.DELETE_COLOR}
              fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
              onHandlePress={() => {
                onPressReportStory(storyDetail?.storyId);
              }}
              customStyle={styles.button}
              disabled={storyDetail?.report ? storyDetail?.report : false}
            />
          </ScrollView>
        </View>
        <View style={styles.playerStyle}>
          <CTImage
            src={DummyPlayer}
            imageStyle={styles.imageStyle}
            onHandlePress={() => {}}
          />
          <View style={styles.playerTextContainer}>
            <CTLabel
              text={storyDetail?.title}
              fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
              fontSize={CONSTANTS.THEME.typography.fontSizes.sm}
              customStyle={styles.playerTextStyle}
            />
            <CTLabel
              text={getTimer()}
              fontFamily={CONSTANTS.THEME.typography.fontFamily.Medium}
              fontSize={CONSTANTS.THEME.typography.fontSizes.sm}
              color={CONSTANTS.THEME.colors.PLAY_COUNTER}
              customStyle={styles.playerTextStyle}
            />
          </View>

          <CTImage
            src={isPlaying ? Pause : Play}
            imageStyle={styles.imageStyle}
            onHandlePress={async () => {
              await onPlayPausePress();
            }}
          />
        </View>
        <ImageView
          images={getImageList()}
          imageIndex={0}
          visible={showImageView}
          swipeToCloseEnabled={true}
          onRequestClose={() => setImageView(false)}
        />
      </CTSafeAreaView>
    </CTBackground>
  );
};

export default PlayStory;

const styles = StyleSheet.create({
  imageContainer: {width: '100%', height: '30%'},
  image: {width: '100%', height: '100%'},

  imageStyle: {
    width: 50,
    height: 50,
    borderRadius: 50,
  },
  backStyle: {
    position: 'absolute',
    justifyContent: 'center',
    left: CONSTANTS.THEME.size.WIDTH * 0.04,
    top: CONSTANTS.THEME.size.WIDTH * 0.2,
  },
  favoriteStyle: {
    position: 'absolute',
    justifyContent: 'center',
    right: CONSTANTS.THEME.size.WIDTH * 0.2,
    top: CONSTANTS.THEME.size.WIDTH * 0.2,
  },
  deleteStyle: {
    position: 'absolute',
    justifyContent: 'center',
    right: CONSTANTS.THEME.size.WIDTH * 0.04,
    top: CONSTANTS.THEME.size.WIDTH * 0.2,
  },
  headerStyle: {
    flexDirection: 'row',
    marginHorizontal: CONSTANTS.THEME.size.WIDTH * 0.04,
    marginVertical: CONSTANTS.THEME.size.WIDTH * 0.04,
  },
  playerStyle: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: CONSTANTS.THEME.size.WIDTH * 0.04,
    paddingVertical: CONSTANTS.THEME.size.WIDTH * 0.04,
    backgroundColor: CONSTANTS.THEME.colors.PLAYER_BACKGROUND,
  },
  dividerStyle: {
    backgroundColor: CONSTANTS.THEME.colors.GREY_TEXT_COLOR,
    height: 1,
    marginHorizontal: CONSTANTS.THEME.size.WIDTH * 0.04,
    marginVertical: CONSTANTS.THEME.size.WIDTH * 0.04,
  },
  describeStyle: {
    paddingVertical: CONSTANTS.THEME.size.xxl,
    marginStart: 20,
  },
  playerTextContainer: {
    width: CONSTANTS.THEME.size.WIDTH * 0.6,
    flexDirection: 'column',
    marginEnd: CONSTANTS.THEME.size.WIDTH * 0.05,
  },
  playerTextStyle: {
    marginHorizontal: CONSTANTS.THEME.size.xl,
    paddingVertical: CONSTANTS.THEME.size.xs,
  },
  button: {
    borderRadius: 15,
    marginBottom: CONSTANTS.THEME.size.HEIGHT * 0.1,
    alignSelf: 'center',
    width: '50%',
  },
});
