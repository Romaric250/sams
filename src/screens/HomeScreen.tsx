import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, Dimensions } from 'react-native';
import { Colors } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

interface HomeScreenProps {
  onNavigate: (screen: string, params?: any) => void;
}

const { width } = Dimensions.get('window');

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  // Example data - in real app, this would come from API/state
  const soilData = {
    temperature: 24,
    humidity: 65,
    pH: 6.8,
    moisture: 72,
    status: 'optimal' as const,
    lastUpdated: '2 hours ago',
  };

  const weatherData = {
    temperature: 26,
    condition: 'sunny' as const,
    humidity: 60,
  };

  const getSoilStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return Colors.soil.optimal;
      case 'good': return Colors.soil.good;
      case 'moderate': return Colors.soil.moderate;
      case 'poor': return Colors.soil.poor;
      default: return Colors.soil.critical;
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return 'sunny';
      case 'cloudy': return 'cloudy';
      case 'rainy': return 'rainy';
      default: return 'partly-sunny';
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" style={{ paddingTop: 0 }}>
      {/* Main Content */}
      <ScrollView 
        className="flex-1" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }}
      >
        {/* Header */}
        <View className="bg-white px-4 py-3 border-b border-gray-200">
          <View className="flex-row justify-between items-center">
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-800">SAMS</Text>
              <Text className="text-gray-500 text-sm">Smart Agricultural Monitoring</Text>
            </View>
            <TouchableOpacity 
              onPress={() => onNavigate('notifications')}
              className="p-2"
            >
              <Ionicons name="notifications-outline" size={20} color={Colors.text.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Weather Widget */}
        <View className="bg-white mx-4 mt-4 rounded-lg p-4 shadow-sm">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-sm text-gray-500">Weather</Text>
              <Text className="text-lg font-semibold text-gray-800">{weatherData.temperature}°C</Text>
            </View>
            <View className="items-center">
              <Ionicons 
                name={getWeatherIcon(weatherData.condition)} 
                size={24} 
                color={Colors.weather.sunny} 
              />
              <Text className="text-xs text-gray-500 mt-1">{weatherData.condition}</Text>
            </View>
          </View>
        </View>

        {/* Example Soil Data */}
        <View className="bg-white mx-4 mt-3 rounded-lg p-4 shadow-sm">
          <View className="flex-row justify-between items-center mb-3">
            <View>
              <Text className="text-sm font-medium text-gray-800">Example Soil Readings</Text>
              <Text className="text-xs text-gray-500">Last updated: {soilData.lastUpdated}</Text>
            </View>
            <View 
              className="px-2 py-1 rounded-full"
              style={{ backgroundColor: getSoilStatusColor(soilData.status) + '20' }}
            >
              <Text 
                className="text-xs font-medium"
                style={{ color: getSoilStatusColor(soilData.status) }}
              >
                {soilData.status.toUpperCase()}
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between">
            <View className="items-center flex-1">
              <Text className="text-lg font-bold text-gray-800">{soilData.temperature}°C</Text>
              <Text className="text-xs text-gray-500">Temperature</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-lg font-bold text-gray-800">{soilData.humidity}%</Text>
              <Text className="text-xs text-gray-500">Humidity</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-lg font-bold text-gray-800">{soilData.pH}</Text>
              <Text className="text-xs text-gray-500">pH Level</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-lg font-bold text-gray-800">{soilData.moisture}%</Text>
              <Text className="text-xs text-gray-500">Moisture</Text>
            </View>
          </View>
        </View>

        {/* Device Status */}
        <View className="bg-yellow-50 mx-4 mt-3 rounded-lg p-4 border border-yellow-200">
          <View className="flex-row items-center">
            <Ionicons name="information-circle" size={20} color={Colors.warning} />
            <View className="ml-3 flex-1">
              <Text className="text-sm font-medium text-gray-800">No Device Connected</Text>
              <Text className="text-xs text-gray-600">Insert your IoT device to get real-time soil readings</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="mx-4 mt-4">
          <Text className="text-base font-semibold text-gray-800 mb-3">Quick Actions</Text>
          
          <View className="flex-row justify-between">
            <TouchableOpacity 
              className="flex-1 bg-green-500 rounded-lg p-3 mr-2 items-center"
              onPress={() => onNavigate('cropSelection')}
              style={{ minHeight: 80 }}
            >
              <Ionicons name="leaf-outline" size={20} color="white" />
              <Text className="text-white font-medium mt-2 text-sm text-center">Select Crop</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className="flex-1 bg-blue-500 rounded-lg p-3 ml-2 items-center"
              onPress={() => onNavigate('scanAnalyze', { cropId: 'demo' })}
              style={{ minHeight: 80 }}
            >
              <Ionicons name="bluetooth-outline" size={20} color="white" />
              <Text className="text-white font-medium mt-2 text-sm text-center">Insert Device & Scan</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View className="mx-4 mt-4">
          <Text className="text-base font-semibold text-gray-800 mb-3">Recent Activity</Text>
          
          <View className="bg-white rounded-lg p-4 shadow-sm">
            <View className="flex-row items-center mb-3">
              <View className="w-2 h-2 bg-green-500 rounded-full mr-3" />
              <Text className="text-sm text-gray-600">Last scan: Maize field</Text>
              <Text className="text-xs text-gray-400 ml-auto">3 days ago</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
              <Text className="text-sm text-gray-600">Crop recommendation: Tomatoes</Text>
              <Text className="text-xs text-gray-400 ml-auto">1 week ago</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Navigation */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <View className="flex-row justify-around py-3">
          <TouchableOpacity className="items-center">
            <Ionicons name="home" size={20} color={Colors.primary} />
            <Text className="text-xs text-green-600 font-medium mt-1">Home</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className="items-center"
            onPress={() => onNavigate('lms')}
          >
            <Ionicons name="library-outline" size={20} color={Colors.text.secondary} />
            <Text className="text-xs text-gray-500 mt-1">Learn</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className="items-center"
            onPress={() => onNavigate('historyReports')}
          >
            <Ionicons name="bar-chart-outline" size={20} color={Colors.text.secondary} />
            <Text className="text-xs text-gray-500 mt-1">History</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className="items-center"
            onPress={() => onNavigate('profile')}
          >
            <Ionicons name="person-outline" size={20} color={Colors.text.secondary} />
            <Text className="text-xs text-gray-500 mt-1">Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;


