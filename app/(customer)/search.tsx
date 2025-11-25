import React from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Event } from '../../types';
import { MaterialIcons } from '@expo/vector-icons';
import { EVENTS } from '../../constants/mockData';

export default function SearchScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [query, setQuery] = React.useState('');

  const filteredEvents = query 
    ? EVENTS.filter(e => e.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 gap-2">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <View className="flex-1 flex-row items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-3 h-10">
          <MaterialIcons name="search" size={20} color="#94a3b8" />
          <TextInput 
            autoFocus
            placeholder="Search events..."
            placeholderTextColor="#94a3b8"
            value={query}
            onChangeText={setQuery}
            className="flex-1 ml-2 text-slate-900 dark:text-white"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <MaterialIcons name="close" size={20} color="#94a3b8" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View className="flex-1 p-4">
        {query.length === 0 ? (
          <View>
            <Text className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Searches</Text>
            <View className="flex-row flex-wrap gap-2">
              {['Hamilton', 'Concerts', 'Theater'].map((term, i) => (
                <TouchableOpacity key={i} className="bg-slate-200 dark:bg-slate-800 px-4 py-2 rounded-full" onPress={() => setQuery(term)}>
                  <Text className="text-slate-700 dark:text-slate-300">{term}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <FlatList<Event>
            data={filteredEvents}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity 
                onPress={() => navigation.navigate('EventDetails', { eventId: item.id })}
                className="flex-row gap-4 mb-4 bg-white dark:bg-slate-800 p-3 rounded-xl"
              >
                <Image source={{ uri: item.image }} className="w-16 h-16 rounded-lg bg-slate-300" />
                <View className="flex-1 justify-center">
                  <Text className="font-bold text-slate-900 dark:text-white text-base">{item.title}</Text>
                  <Text className="text-slate-500 dark:text-slate-400 text-sm">{item.date}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#94a3b8" style={{alignSelf: 'center'}} />
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View className="items-center pt-10">
                <MaterialIcons name="search-off" size={48} color="#94a3b8" />
                <Text className="text-slate-500 mt-4">No results found</Text>
              </View>
            }
          />
        )}
      </View>
    </View>
  );
}