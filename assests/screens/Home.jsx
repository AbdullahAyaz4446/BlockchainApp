import { StyleSheet, Text, View, RefreshControl } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import ActionSheet, { FlatList } from 'react-native-actions-sheet';
import Button from '../../assests/components/button';

const sampleData = [
  { id: '1', name: 'Item 1' },
  { id: '2', name: 'Item 2' },
  { id: '3', name: 'Item 3' },
  { id: '4', name: 'Item 4' },
  { id: '5', name: 'Item 5' },
  { id: '6', name: 'Item 6' },
  { id: '7', name: 'Item 7' },
  { id: '8', name: 'Item 8' },
  { id: '9', name: 'Item 9' },
  { id: '10', name: 'Item 10' },
  { id: '11', name: 'Item 11' },
  { id: '12', name: 'Item 12' },
];

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [sheetHeight, setSheetHeight] = useState('0%');
  const [refreshing, setRefreshing] = useState(false);
  const actionSheetRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      actionSheetRef.current?.show();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleSheetChange = index => {
    if (index === 0) setSheetHeight('50%');
    else if (index === 1) setSheetHeight('90%');
  };

  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.content}>
        {loading ? (
          <LottieView
            source={require('../animations/loading.json')}
            autoPlay
            loop
            style={styles.lottie}
          />
        ) : (
          <>
            <Text style={styles.title}>ActionSheet Example</Text>
            <LottieView
              source={require('../animations/CheckAnimation.json')}
              autoPlay
              loop
              style={styles.lottie}
            />
          </>
        )}
      </View>

      <ActionSheet
        ref={actionSheetRef}
        snapPoints={[50, 90]}
        onSnap={handleSheetChange}
        gestureEnabled={true}
        closable={false}
        indicator={false}
        backgroundInteractionEnabled={true}
        containerStyle={[
          styles.actionSheetContainer,
          { height: `${sheetHeight}%` },
        ]}
      >
        <View style={styles.buttonsWrapper}>
          <Button
            title="Token"
            onPress={() => console.log('Button 1 Pressed')}
          />
          <Button
            title="Defi"
            onPress={() => console.log('Button 2 Pressed')}
          />
          <Button
            title="NFTs"
            onPress={() => console.log('Button 3 Pressed')}
          />
        </View>

        <FlatList
          data={sampleData}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingTop: 60, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View
              style={{
                padding: 15,
                marginVertical: 5,
                backgroundColor: '#e0e0e0',
                borderRadius: 8,
              }}
            >
              <Text>{item.name}</Text>
            </View>
          )}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </ActionSheet>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0f2f5' },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#333',
  },
  lottie: { width: '100%', height: 200 },

  actionSheetContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },

  buttonsWrapper: {
    position: 'absolute',
    top: -30,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    zIndex: 10,
  },

  buttonCustom: {
    backgroundColor: '#6C63FF',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonTextCustom: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  sheetContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  listItem: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#F5F5FF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
});
