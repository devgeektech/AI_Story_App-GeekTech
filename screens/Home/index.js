import {
  ActivityIndicator,
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import CONSTANTS from '../../utils/constants';
import {CTBackground, CTSafeAreaView, StoryGridItem} from '../../components';
import CTLabel from '../../components/CTLabel';
import CTButton from '../../components/CTButton';
import {useNavigation} from '@react-navigation/native';
import {RouteNames} from '../../utils/routesName';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import Emitter from '../../utils/eventEmitter';

const Home = () => {
  const navigation = useNavigation();
  const [stories, setStories] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    fetchStories();
    Emitter.on(CONSTANTS.EVENTS.REFRESH_HOME, () => {
      fetchStories();
    });
    return () => {
      Emitter.off(CONSTANTS.EVENTS.REFRESH_HOME);
    };
  }, []);

  const fetchStories = async () => {
    if (auth().currentUser) {
      setLoading(true);
      await firestore()
        .collection(CONSTANTS.FIREBASE.COLLECTIONS.STORIES)
        .where(CONSTANTS.FIREBASE.KEYS.OWNER_ID, '==', auth().currentUser.uid)
        .orderBy(CONSTANTS.FIREBASE.KEYS.CREATED_DATE, 'desc')
        .get()
        .then(data => {
          const storiesList = data.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          setStories(storiesList);
          setIsRefreshing(false);
          setLoading(false);
        })
        .catch(error => {
          setIsRefreshing(false);
          setLoading(false);
          console.log(error);
        });
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchStories();
  };

  return (
    <CTBackground>
      <CTSafeAreaView>
        <CTLabel
          text={CONSTANTS.TEXT.YOUR_STORY}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          fontSize={CONSTANTS.THEME.typography.fontSizes.xl}
          customStyle={styles.storyText}
        />
        <CTButton
          text={CONSTANTS.TEXT.CREATE_STORY}
          backgroundColor={CONSTANTS.THEME.colors.PRIMARY_COLOR}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.Regular}
          onHandlePress={() => {
            navigation.navigate(RouteNames.CREATE_STORY);
          }}
          customStyle={styles.button}
        />
        <CTLabel
          text={CONSTANTS.TEXT.YOUR_STORIES}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          fontSize={CONSTANTS.THEME.typography.fontSizes.xl}
          customStyle={styles.stories}
        />

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color={CONSTANTS.THEME.colors.TEXT_COLOR}
          />
        ) : (
          <FlatList
            contentContainerStyle={styles.flatList}
            data={stories}
            keyExtractor={(item, index) => `${index}`}
            numColumns={1}
            showsVerticalScrollIndicator={false}
            renderItem={({item, index}) => (
              <StoryGridItem
                listSize={stories.size}
                item={item}
                index={index}
                onHandlePress={() => {
                  navigation.navigate(RouteNames.PLAY_STORY, {
                    storyId: item.storyId,
                    navigationFrom: CONSTANTS.EVENTS.PLAY_STORY,
                  });
                }}
              />
            )}
            refreshControl={
              <RefreshControl
                enabled={true}
                tintColor={
                  Platform.OS == 'android'
                    ? CONSTANTS.THEME.colors.TRANSPARENT
                    : CONSTANTS.THEME.colors.TEXT_COLOR
                }
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
              />
            }
          />
        )}
      </CTSafeAreaView>
    </CTBackground>
  );
};

export default Home;

const styles = StyleSheet.create({
  storyText: {
    textAlign: 'center',
    paddingVertical: CONSTANTS.THEME.size.xl,
  },
  button: {
    width: CONSTANTS.THEME.size.WIDTH * 0.6,
    borderRadius: CONSTANTS.THEME.size.xl,
    height: 44,
    alignSelf: 'center',
    marginVertical: CONSTANTS.THEME.size.xxl,
  },
  stories: {
    paddingVertical: CONSTANTS.THEME.size.xl,
    paddingHorizontal: CONSTANTS.THEME.size.xxl,
  },
  flatList: {paddingBottom: 20},
});
