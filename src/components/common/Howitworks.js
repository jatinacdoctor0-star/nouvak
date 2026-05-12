import React, { useState } from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Text,
  Dimensions,
} from 'react-native';
import Colors from '../../constants/Colors';
import { Fonts } from '../../constants/Fonts';
import AppText from '../atoms/AppText';
import { hp, rf, wp } from '../../utils/Responvie';
import YoutubePlayer from 'react-native-youtube-iframe';
import ShortsPlayer from '../molecules/ShortsPlayer';
const Howitworks = ({ data }) => {
  const [videoId, setVideoId] = useState(null);
  const [play, setPlay] = useState(false);

  // 🔹 Extract YouTube ID (supports all URLs)
  const getYoutubeId = url => {
    const regExp =
      /(?:youtube\.com\/(?:.*v=|.*\/)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url?.match(regExp);
    return match ? match[1] : null;
  };

  // 🔹 Thumbnail
  const getThumbnail = url => {
    const id = getYoutubeId(url);
    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  };

  // 🔥 Open Video with autoplay
  const openVideo = id => {
    setVideoId(id);
    setPlay(false);

    setTimeout(() => {
      setPlay(true);
    }, 500);
  };

  const closeVideo = () => {
    setPlay(false);
    setVideoId(null);
  };
  const { height, width } = Dimensions.get('window');
  const renderItem = ({ item, index }) => {
    const id = getYoutubeId(item?.mediaUrl);

    return (
      <TouchableOpacity
        style={[styles.card, { marginLeft: index === 0 ? 15 : 0 }]}
        onPress={() => openVideo(id)}
      >
        <Image
          source={{ uri: getThumbnail(item?.mediaUrl) }}
          style={styles.thumbnail}
        />
      </TouchableOpacity>
    );
  };
  return (
    <View
      style={{
        backgroundColor: Colors?.white,
        paddingVertical: 7,
        borderRadius: 16,
      }}
    >
      <AppText
        animation={'flipInY'}
        Title={'How it works?'}
        style={{
          color: Colors?.text,
          fontSize: rf(14),
          fontFamily: Fonts?.Jakarta700,
          // marginTop: 10,
          marginLeft: 15,
          textAlign: 'center',
          alignSelf: 'flex-start',
        }}
      />

      <View style={{ marginTop: 10 }}>
        <FlatList
          data={data}
          // style={{ marginLeft: 15 }}
          horizontal
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          showsHorizontalScrollIndicator={false}
        />

        {/* 🔥 Modal Player */}
        <Modal
          visible={!!videoId}
          transparent
          animationType="fade"
          onRequestClose={closeVideo}
        >
          <TouchableOpacity
            onPress={() => closeVideo()}
            style={styles.modalContainer}
          >
            <TouchableOpacity
              activeOpacity={100}
              onPress={() => {}}
              style={styles.playerCard}
            >
              {/* ❌ Close Button */}
              <TouchableOpacity style={styles.closeBtn} onPress={closeVideo}>
                <Text style={{ color: '#fff', fontSize: 16 }}>✕</Text>
              </TouchableOpacity>

              {/* 🎬 YouTube Player */}
              {videoId && (
                <YoutubePlayer
                  width={wp(100)}
                  height={hp(30)}
                  // width={width}
                  // height={height}
                  play={play}
                  videoId={videoId}
                  webViewProps={{
                    allowsFullscreenVideo: true,
                  }}
                  initialPlayerParams={{
                    controls: false,
                    modestbranding: true,
                    rel: false,
                    mute: 0,
                    showinfo: false,
                  }}
                />
              )}
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      </View>
    </View>
  );
};

export default Howitworks;

const styles = StyleSheet.create({
  card: {
    marginRight: 12,
  },
  thumbnail: {
    width: wp(20),
    height: wp(35),
    borderRadius: 10,
  },
  playButton: {
    // position: 'absolute',
    // top: '40%',
    // left: '40%',
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerCard: {
    width: '100%',
    // backgroundColor: '#000',
    borderRadius: 12,
    // padding: 10,
    // height: 500,
  },
  closeBtn: {
    position: 'absolute',
    top: -20,
    right: 10,
    backgroundColor: 'red',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
});
