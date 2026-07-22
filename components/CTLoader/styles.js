import {StyleSheet} from 'react-native';
import CONSTANTS from '../../utils/constants';

const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  loaderContainer: {
    marginTop: CONSTANTS.THEME.size.HEIGHT * 0.15,
    width: CONSTANTS.THEME.size.WIDTH * 0.3,
    height: CONSTANTS.THEME.size.WIDTH * 0.3,
  },
  loaderImageStyle: {
    width: CONSTANTS.THEME.size.WIDTH * 0.3,
    height: CONSTANTS.THEME.size.WIDTH * 0.3,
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
