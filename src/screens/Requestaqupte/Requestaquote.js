import { FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import MainContainer from '../../components/common/MainContainer';
import Header from '../../components/atoms/Header';
import useHomeApi from '../../hooks/useHomeApi';
import AutoSlider from '../../components/common/AutoSlider';

const Requestaquote = ({ route }) => {
  const NaigatedData = route?.params;
  const { data, loading, error, refetch } = useHomeApi('OLD_BOILER');
  console.log(data, 'asdhaskodlaj');

  return (
    <MainContainer>
      <Header title={NaigatedData?.name} />
      <FlatList
        data={data}
        style={{ marginBottom: Platform?.OS === 'ios' ? 80 : 80 }}
        renderItem={({ item, index }) => {
          // console.log(item, 'lllllllllllllllllll');
          if (item?.section === 'TOP') {
            return <AutoSlider Data={item?.items} />;
          }
        }}
      />
    </MainContainer>
  );
};

export default Requestaquote;

const styles = StyleSheet.create({});
