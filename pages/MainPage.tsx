import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { items } from '../data/items';

const MainPage = ({ navigation }: any) => {
  return (
     <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
            <Text className="text-4xl font-extrabold text-gray-900 mb-1">
                ร้านค้า
            </Text>
        </View>
         <View className="flex-row flex-wrap justify-between">
             {items.map((p) => (
                <TouchableOpacity
                    key={p.id}
                     className="w-[48%] bg-white rounded-2xl mb-5 overflow-hidden shadow-lg"
                    onPress={() => navigation.navigate('Detail', {item: p})}
                >
                <View className="bg-gray-200 h-40 justify-center items-center">
                <Image
                  source={{ uri: p.image }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
              <Text className="text-base text-gray-900 font-bold leading-tight">
                  {p.name}
                </Text>
                <Text className="text-xl text-blue-600 font-extrabold mt-1 mb-3">
                  ฿{p.price.toLocaleString()}
                </Text>

                </TouchableOpacity>
             ))}
        </View>
    </ScrollView>
  )
}

export default MainPage