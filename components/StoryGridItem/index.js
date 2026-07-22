import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {DummyImage} from '../../assets';
import CONSTANTS from '../../utils/constants';
import CTLabel from '../CTLabel';

const StoryGridItem = ({listSize, item, index, onHandlePress}) => {
  const lastItem = listSize;
  const lastItemStyle = {flex: lastItem ? 1 / 2 : 1};
  return (
    <TouchableOpacity
      style={[styles.container, lastItemStyle]}
      onPress={onHandlePress}>
      <FastImage
        style={styles.image}
        source={
          item?.imageId
            ? item?.imageId.length > 0
              ? {
                  uri: `${CONSTANTS.API.BASE_URL}${CONSTANTS.API.IMAGES}${item?.imageId}.png`,
                }
              : DummyImage
            : DummyImage
        }
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.titleContainer}>
        {/* {console.log(item.fileId)} */}
        <CTLabel
          numberOfLines={1}
          text={item.title}
          fontFamily={CONSTANTS.THEME.typography.fontFamily.SemiBold}
          fontSize={CONSTANTS.THEME.typography.fontSizes.sm}
        />
      </View>
    </TouchableOpacity>
  );
};

export default StoryGridItem;

const styles = StyleSheet.create({
  image: {width: '100%', height: '80%'},
  container: {
    borderRadius: CONSTANTS.THEME.size.xl,
    overflow: 'hidden',
    height: CONSTANTS.THEME.size.WIDTH * 0.6,
    marginBottom: CONSTANTS.THEME.size.xl,
    marginHorizontal: CONSTANTS.THEME.size.xl,
  },
  titleContainer: {
    backgroundColor: CONSTANTS.THEME.colors.DARK_GREY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 8,
  },
});
