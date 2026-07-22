import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  editImageStyle: {
    width: 20,
    height: 20,
  },
  dividerStyle: {
    backgroundColor: 'white',
    height: 0.5,
    width: '100%',
  },
  actionStyle: {
    position: 'absolute',
    justifyContent: 'center',
    right: 20,
    top: 0,
    bottom: 0,
  },
});
export default styles;
