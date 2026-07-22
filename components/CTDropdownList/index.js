import React, {useRef, useState} from 'react';
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  View,
  Image,
} from 'react-native';
import CTLabel from '../CTLabel';
import CONSTANTS from '../../utils/constants';
import {ArrowDown} from '../../assets';

const CTDropdownList = ({label, data, onSelect}) => {
  const DropdownButton = useRef();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(undefined);
  const [dropdownTop, setDropdownTop] = useState(0);

  const toggleDropdown = () => {
    visible ? setVisible(false) : openDropdown();
  };

  const openDropdown = () => {
    DropdownButton.current.measure((_fx, _fy, _w, h, _px, py) => {
      setDropdownTop(py + h);
    });
    setVisible(true);
  };

  const onItemPress = item => {
    setSelected(item);
    onSelect(item);
    setVisible(false);
  };

  const renderItem = ({item}) => (
    <TouchableOpacity style={styles.item} onPress={() => onItemPress(item)}>
      <CTLabel
        text={item.label}
        color={CONSTANTS.THEME.colors.BLACK_COLOR}
        fontFamily={CONSTANTS.THEME.typography.fontFamily.Regular}
        fontSize={CONSTANTS.THEME.typography.fontSizes.md}
      />
    </TouchableOpacity>
  );

  const renderDropdown = () => {
    return (
      <Modal visible={visible} transparent animationType="none">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setVisible(false)}>
          <View style={[styles.dropdown, {top: dropdownTop}]}>
            <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };

  return (
    <TouchableOpacity
      ref={DropdownButton}
      style={styles.button}
      onPress={toggleDropdown}>
      {renderDropdown()}

      <CTLabel
        text={(selected && selected.label) || label}
        color={CONSTANTS.THEME.colors.BLACK_COLOR}
        fontFamily={CONSTANTS.THEME.typography.fontFamily.Regular}
        fontSize={CONSTANTS.THEME.typography.fontSizes.md}
        customStyle={styles.buttonText}
      />
      <Image style={styles.arrow} resizeMode="contain" source={ArrowDown} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  arrow: {height: 20, width: 20},
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#efefef',
    height: 50,
    zIndex: 1,
    paddingHorizontal: CONSTANTS.THEME.size.xl,
  },
  buttonText: {
    flex: 1,
  },
  icon: {
    marginRight: 10,
  },
  dropdown: {
    position: 'absolute',
    backgroundColor: CONSTANTS.THEME.colors.TEXT_COLOR,
    width: '90%',
    shadowColor: '#000000',
    shadowRadius: 4,
    shadowOffset: {height: 4, width: 0},
    shadowOpacity: 0.5,
    alignSelf: 'center',
  },
  overlay: {
    width: '100%',
    height: '100%',
  },
  item: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
});

export default CTDropdownList;
