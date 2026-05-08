// GenderSelector.js

import React, { useState } from 'react';
import ClickToOpenModal from '../common/ClickToOpenModal';
import GenralModal from '../common/GenralModal';
import { View } from 'react-native';

const SelectorWithModals = ({
  label,
  modalTitle,
  data = [],
  value,
  onSelect,
  downarrowVisible,
  marginBottom,
  inputBoxStyle,
}) => {
  const [visible, setVisible] = useState(false);

  const handleSelect = item => {
    onSelect(item);
    setVisible(false);
  };

  return (
    <View style={{ marginBottom: marginBottom }}>
      <ClickToOpenModal
        downarrowVisible={downarrowVisible}
        Label={label}
        SelectData={value}
        inputBoxStyle={inputBoxStyle}
        HandlePress={() => setVisible(true)}
      />

      <GenralModal
        visible={visible}
        onClose={() => setVisible(false)}
        ModalTitle={modalTitle}
        data={data}
        onSelect={handleSelect}
      />
    </View>
  );
};

export default SelectorWithModals;
