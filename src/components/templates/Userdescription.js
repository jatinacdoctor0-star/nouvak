import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Colors from '../../constants/Colors';
import AppText from '../atoms/AppText';
import { rf, wp } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import { descriptionData } from '../../utils/Hardcodedata';
import AccordionList from '../molecules/Accordionlist';

const Userdescription = () => {
  const [activeTab, setActiveTab] = useState('benefits');

  const renderContent = () => {
    if (activeTab === 'benefits') {
      return (
        <FlatList
          data={descriptionData}
          renderItem={({ item, index }) => {
            return (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: Colors?.white,
                  marginTop: 10,
                  paddingVertical: 10,
                  paddingHorizontal: 10,
                  borderRadius: 16,
                }}
              >
                <Image source={item?.image} style={{ width: 40, height: 40 }} />
                <View style={{ marginLeft: 10 }}>
                  <AppText
                    Title={item?.title}
                    style={{
                      color: Colors?.text,
                      fontSize: rf(14),
                      fontFamily: Fonts?.Jakarta600,
                    }}
                  />
                  <AppText
                    Title={item?.description}
                    style={{
                      color: Colors?.labelColor,
                      fontSize: rf(12),
                      fontFamily: Fonts?.Jakarta400,
                      width: wp(70),
                      marginTop: 7,
                    }}
                  />
                </View>
              </View>
            );
          }}
        />
      );
    }

    if (activeTab === 'description') {
      return (
        <View style={styles.card}>
          <AppText
            Title={
              'This service provides high quality support with fast response time and reliable performance.'
            }
            style={styles.contentText}
          />
        </View>
      );
    }

    if (activeTab === 'tnc') {
      return (
        <View style={styles.card}>
          <AppText
            Title={'• No refund after service'}
            style={styles.contentText}
          />
          <AppText Title={'• Valid for 30 days'} style={styles.contentText} />
          <AppText
            Title={'• Terms may change anytime'}
            style={styles.contentText}
          />
        </View>
      );
    }
  };
  return (
    <View style={{ marginTop: 10 }}>
      {/* Tabs */}
      <View style={styles.tabContainer}>
        {['benefits', 'description', 'tnc'].map((tab, index) => {
          const labels = ['Key Benefits', 'Description', 'T&C'];

          return (
            <TouchableOpacity
              key={index}
              style={[styles.tabButton, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <AppText
                Title={labels[index]}
                style={[
                  styles.labelText,
                  activeTab === tab && styles.activeText,
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Content */}
      <View style={{ marginTop: 1 }}>{renderContent()}</View>
      <Image
        source={require('../../assets/Images/poster1.png')}
        style={{
          marginTop: 10,
          width: '100%',
          height: wp(36),
        }}
      />
      <AppText Title={'FAQs'} style={styles?.headerText} />
      <AccordionList />
      <TouchableOpacity
        activeOpacity={0.75}
        // onPress={showPopup}
        style={styles.serviceCard}
      >
        <Text style={styles.cardEmoji}>🔧</Text>
        <Text style={styles.serviceText}>Looking for Other Service?</Text>
        <View style={styles.arrowBtn}>
          <Text style={styles.arrowText}>›</Text>
        </View>
      </TouchableOpacity>

      {/* Card 2 - Need Help */}
      <TouchableOpacity
        activeOpacity={0.75}
        // onPress={showPopup}
        style={styles.helpCard}
      >
        <View style={styles.supportIconWrap}>
          <Text style={styles.cardEmoji}>👨‍💼</Text>
          <View style={styles.supportBadge}>
            <Text style={styles.supportBadgeText}>SUPPORT</Text>
          </View>
        </View>
        <Text style={styles.helpText}>Need Help?</Text>
        <View style={styles.chatBtn}>
          <Text style={styles.chatIcon}>💬</Text>
          <Text style={styles.chatText}> Chat</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Userdescription;

const styles = StyleSheet.create({
  headerText: {
    color: Colors.text,
    fontSize: rf(15),
    marginTop: 10,
    fontFamily: Fonts.Jakarta700,
  },
  labelText: {
    color: Colors?.iconGray,

    fontSize: rf(13),
    fontFamily: Fonts?.Jakarta600,
    marginRight: 10,
  },
  tabContainer: {
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: Colors?.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeText: {
    color: Colors?.black,
  },
  serviceCard: {
    backgroundColor: '#fde8c8',
    borderRadius: 20,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  serviceText: {
    flex: 1,
    fontSize: rf(14),
    // fontWeight: '700',
    fontFamily: Fonts?.Jakarta600,
    color: '#7a1515',
  },
  arrowBtn: {
    // width: 38,
    // height: 38,
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: { fontSize: 22, color: '#333', fontWeight: 'bold' },
  // Help Card
  helpCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    // shadowColor: '#f9a825',
    // shadowOffset: { width: 0, height: 4 },

    marginTop: 10,
  },
  supportIconWrap: { alignItems: 'center' },
  supportBadge: {
    backgroundColor: '#4a90e2',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginTop: 2,
  },
  supportBadgeText: { color: 'white', fontSize: 7, fontWeight: '800' },
  helpText: { flex: 1, fontSize: rf(14), fontWeight: '600', color: '#555' },
  chatBtn: {
    backgroundColor: '#eef0f5',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatIcon: { fontSize: 14 },
  chatText: { fontSize: rf(14), fontWeight: '600', color: '#333' },
  cardEmoji: { fontSize: 20 },
});
