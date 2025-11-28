import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'

const ProductDetail = ({ route, navigation }: any) => {
  const { item } = route.params;
  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="bg-white">
        <Image
          className="w-full h-80"
          source={{ uri: item.image }}
          resizeMode="cover"
        />
      </View>
      </ScrollView>
  );
};

export default ProductDetail;