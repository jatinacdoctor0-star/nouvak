import React from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const { height, width } = Dimensions.get('window');

const ShortsPlayer = () => {
  const videoId = 'TVFS_WjvchU';

  const html = `
    <html>
      <body style="margin:0;padding:0;background:black;">
        <iframe 
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&modestbranding=1&playsinline=1"
          frameborder="0"
          allow="autoplay; encrypted-media"
          allowfullscreen
        ></iframe>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        // source={{ html }}
        source={{
          uri: `https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&autoplay=1`,
        }}
        style={{ height, width }}
        javaScriptEnabled={true}
        allowsFullscreenVideo={true}
        mediaPlaybackRequiresUserAction={false}
      />
    </View>
  );
};

export default ShortsPlayer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
});
