import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import MainContainer from '../../components/common/MainContainer';
import AppText from '../../components/atoms/AppText';
import Header from '../../components/atoms/Header';

const Help = () => {
  return (
    <MainContainer>
      <Header title={'help'} />
      <AppText Title={'Under devlpoernt'} />
    </MainContainer>
  );
};

export default Help;

const styles = StyleSheet.create({});
