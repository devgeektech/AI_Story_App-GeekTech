import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {CTBackground, CTDropdownList, CTSafeAreaView} from '../../components';
import CTLabel from '../../components/CTLabel';
import CONSTANTS from '../../utils/constants';
import CTImage from '../../components/CTImage';
import {Close} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import CTButton from '../../components/CTButton';
import CTLoader from '../../components/CTLoader';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import {RouteNames} from '../../utils/routesName';
import Emitter from '../../utils/eventEmitter';
import DeviceInfo from 'react-native-device-info';

const CreateStory = () => {
  const navigation = useNavigation();
  const [selectedCategory, setCategory] = useState(null);
  const [selectedLanguage, setLanguage] = useState(null);
  const [isLoaderVisible, setLoaderVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [storyId, setStoryId] = useState('');
  const timerRef = useRef(null);
  const textInput = useRef();
  const category = [
    {id: 0, label: 'None'},
    {id: 1, label: 'Magical Forest Adventures'},
    {id: 2, label: 'Underwater Wonderland'},
    {id: 3, label: 'Time-traveling Tales'},
    {id: 4, label: 'Space Odyssey'},
    {id: 5, label: 'Imagination Kingdom'},
    {id: 6, label: 'Maker Stories'},
  ];
  const language = [
    {id: 0, label: 'English'},
    {id: 1, label: 'Spanish'},
    {id: 2, label: 'French'},
    {id: 3, label: 'German'},
    {id: 4, label: 'Italian'},
  ];

  useEffect(() => {
    if (storyId != '') {
      getCreatedStory();
    }
    return () => setStoryId('');
  }, [storyId]);

  // Function to close the Loader after a delay
  const closeAfterTimeout = () => {
    timerRef.current = setTimeout(() => {
      setLoaderVisible(false);
      navigation.goBack();
    }, 1000 * 60 * 3); // Adjust the time delay in milliseconds (e.g., 1000 for 1 second)
  };

  const getCreatedStory = () => {
    firestore()
      .collection(CONSTANTS.FIREBASE.COLLECTIONS.STORIES)
      .doc(storyId)
      .onSnapshot(documentSnapshot => {
        let data = documentSnapshot?.data();
        if (data?.origTitle) {
          setLoaderVisible(false);
          clearTimeout(timerRef.current);
          setTimeout(() => {
            navigation.navigate(RouteNames.PLAY_STORY, {
              storyId: data.storyId,
              navigationFrom: CONSTANTS.EVENTS.CREATE_STORY,
            });
          }, 500);
        }
      });
  };

  const onPressCreateStory = async () => {
    if (title.length <= 3) {
      alert('please describe your story');
      return;
    }
    setLoaderVisible(true);
    const ownerId = auth().currentUser.uid;
    if (auth().currentUser) {
      let story = {
        category: selectedCategory?.label ? selectedCategory?.label : 'None',
        language: selectedLanguage?.label ? selectedLanguage?.label : 'English',
        title: title,
        ownerId: ownerId,
        report: false,
        createdDate: new Date(),
      };
      firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.STORIES)
        .add(story)
        .then(async data => {
          firestore()
            .collection(CONSTANTS.FIREBASE.COLLECTIONS.STORIES)
            .doc(data.id)
            .update({
              storyId: data.id,
              deviceOS: Platform.OS,
              deviceModel: DeviceInfo.getModel(),
              deviceId: DeviceInfo.getDeviceId(),
            })
            .then(async snap => {
              Emitter.emit(CONSTANTS.EVENTS.REFRESH_HOME);
              setStoryId(data.id);
              closeAfterTimeout();
            })
            .catch(error => {
              console.log(error);
              setLoaderVisible(false);
            });
        })
        .catch(error => {
          console.log(error);
          setLoaderVisible(false);
        });
    }
  };

  return (
    <CTBackground>
      <CTSafeAreaView styles={{flexDirection: 'column'}}>
        <View style={styles.headerStyle}>
          <CTImage
            src={Close}
            imageStyle={styles.imageStyle}
            onHandlePress={() => navigation.goBack()}
          />
          <CTLabel
            text={CONSTANTS.TEXT.CREATE_YOUR_STORY}
            fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
            fontSize={CONSTANTS.THEME.typography.fontSizes.xl}
            customStyle={styles.storyText}
          />
        </View>
        <View style={styles.dividerStyle} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'android' ? -300 : 0}>
          <ScrollView bounces={false}>
            <View style={styles.dropdownContainer}>
              <CTDropdownList
                label={'Story Category'}
                data={category}
                onSelect={setCategory}
              />
              <CTDropdownList
                label={'English'}
                data={language}
                onSelect={setLanguage}
              />
            </View>
            <CTLabel
              text={'Describe Your Story'}
              fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
              fontSize={CONSTANTS.THEME.typography.fontSizes.lg}
              color={CONSTANTS.THEME.colors.GREY_TEXT_COLOR}
              customStyle={styles.describeStyle}
            />

            <TextInput
              placeholder="What would you like your story to be about?  Be as specific as you would like."
              keyboardType="default"
              selectionColor={CONSTANTS.THEME.colors.DARK_BLUE}
              ref={textInput}
              style={styles.textInput}
              multiline
              onChangeText={text => {
                setTitle(text);
              }}
            />

            <CTButton
              text={CONSTANTS.TEXT.CREATE_MY_STORY}
              backgroundColor={CONSTANTS.THEME.colors.PRIMARY_COLOR}
              fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
              onHandlePress={() => {
                onPressCreateStory();
              }}
              customStyle={styles.button}
            />
          </ScrollView>
        </KeyboardAvoidingView>
        <Modal
          animationType="slide"
          transparent={true}
          visible={isLoaderVisible}
          onRequestClose={() => {
            setLoaderVisible(false);
          }}>
          <View style={styles.loaderContainer}>
            <CTLoader
              title={CONSTANTS.TEXT.CREATING}
              description={CONSTANTS.TEXT.CREATING_DES}
            />
          </View>
        </Modal>
      </CTSafeAreaView>
    </CTBackground>
  );
};

export default CreateStory;

const styles = StyleSheet.create({
  storyText: {
    width: '80%',
    textAlign: 'center',
    paddingVertical: CONSTANTS.THEME.size.xl,
  },
  imageStyle: {
    marginStart: 20,
    width: 50,
    height: 50,
  },
  headerStyle: {
    flexDirection: 'row',
  },
  dividerStyle: {
    backgroundColor: 'white',
    height: 1,
    width: '100%',
  },
  dropdownContainer: {
    marginTop: 20,
    marginStart: 20,
    width: '60%',
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: CONSTANTS.THEME.colors.TEXT_COLOR,
  },
  describeStyle: {
    paddingVertical: CONSTANTS.THEME.size.xxl,
    marginStart: 20,
  },
  textInput: {
    width: '90%',
    // height: '20%',
    backgroundColor: CONSTANTS.THEME.colors.TEXT_COLOR,
    marginHorizontal: 20,
    borderRadius: 15,
    color: CONSTANTS.THEME.colors.DARK_BLUE,
    paddingVertical: CONSTANTS.THEME.size.xl,
    paddingHorizontal: CONSTANTS.THEME.size.xxl,
    fontFamily: CONSTANTS.THEME.typography.fontFamily.Regular,
    fontSize: CONSTANTS.THEME.typography.fontSizes.md,
  },
  button: {
    marginTop: '20%',
    borderRadius: 15,
    marginBottom: CONSTANTS.THEME.size.BUTTON_HEIGHT,
    alignSelf: 'center',
    width: '50%',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: CONSTANTS.THEME.colors.DARK_BLUE, // semi-transparent background
  },
});
