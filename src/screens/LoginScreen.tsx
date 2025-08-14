import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, TextInput, Alert } from 'react-native';
import { Colors } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

interface LoginScreenProps {
  onBack: () => void;
  onLogin: (email: string, password: string) => void;
  onRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onBack, onLogin, onRegister }) => {
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isEmailMode, setIsEmailMode] = useState(false);

  const handleLogin = () => {
    if (!contact || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    onLogin(contact, password);
  };

  const toggleMode = () => {
    setIsEmailMode(!isEmailMode);
    setContact('');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-3">
        <TouchableOpacity onPress={onBack} className="mb-4">
          <Ionicons name="arrow-back" size={20} color={Colors.text.primary} />
        </TouchableOpacity>
        
        <View className="items-center mb-6">
          <View className="w-16 h-16 bg-green-500 rounded-full items-center justify-center mb-3">
            <Text className="text-white text-2xl">🌱</Text>
          </View>
          <Text className="text-xl font-bold text-gray-800 mb-1">Welcome Back</Text>
          <Text className="text-gray-500 text-center text-sm">Sign in to your SAMS account</Text>
        </View>
      </View>

      {/* Login Form */}
      <View className="flex-1 px-4">
        <View className="space-y-3">
          {/* Contact/Email Toggle */}
          <View className="flex-row bg-gray-100 rounded-lg p-1 mb-3">
            <TouchableOpacity
              className={`flex-1 py-2 px-3 rounded-md ${!isEmailMode ? 'bg-white shadow-sm' : ''}`}
              onPress={() => setIsEmailMode(false)}
            >
              <Text className={`text-center text-sm font-medium ${!isEmailMode ? 'text-green-600' : 'text-gray-500'}`}>
                Contact
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`flex-1 py-2 px-3 rounded-md ${isEmailMode ? 'bg-white shadow-sm' : ''}`}
              onPress={() => setIsEmailMode(true)}
            >
              <Text className={`text-center text-sm font-medium ${isEmailMode ? 'text-green-600' : 'text-gray-500'}`}>
                Email
              </Text>
            </TouchableOpacity>
          </View>

          {/* Contact/Email Input */}
          <View>
            <Text className="text-xs font-medium text-gray-700 mb-1">{isEmailMode ? 'Email' : 'Contact'}</Text>
            <View className="flex-row items-center bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
              <Ionicons 
                name={isEmailMode ? "mail-outline" : "call-outline"} 
                size={16} 
                color={Colors.text.secondary} 
              />
              <TextInput
                className="flex-1 ml-2 text-gray-800 text-sm"
                placeholder={isEmailMode ? "Enter your email" : "Enter your contact"}
                value={contact}
                onChangeText={setContact}
                keyboardType={isEmailMode ? "email-address" : "phone-pad"}
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Input */}
          <View>
            <Text className="text-xs font-medium text-gray-700 mb-1">Password</Text>
            <View className="flex-row items-center bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
              <Ionicons name="lock-closed-outline" size={16} color={Colors.text.secondary} />
              <TextInput
                className="flex-1 ml-2 text-gray-800 text-sm"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? "eye-off-outline" : "eye-outline"} 
                  size={16} 
                  color={Colors.text.secondary} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity className="self-end">
            <Text className="text-green-500 font-medium text-xs">Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            className="bg-green-500 py-3 rounded-lg items-center mt-4"
            onPress={handleLogin}
          >
            <Text className="text-white font-semibold text-base">Sign In</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center my-4">
            <View className="flex-1 h-px bg-gray-300" />
            <Text className="mx-3 text-gray-500 text-xs">or</Text>
            <View className="flex-1 h-px bg-gray-300" />
          </View>

          {/* Register Link */}
          <View className="items-center">
            <Text className="text-gray-500 text-xs">Don't have an account? </Text>
            <TouchableOpacity onPress={onRegister}>
              <Text className="text-green-500 font-semibold text-xs">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;


