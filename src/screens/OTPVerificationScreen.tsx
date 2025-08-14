import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, TextInput, Alert } from 'react-native';
import { Colors } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

interface OTPVerificationScreenProps {
  onBack: () => void;
  onVerify: (otp: string) => void;
  email: string;
  contact?: string;
  type: 'register' | 'reset';
}

const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({ 
  onBack, 
  onVerify, 
  email, 
  contact,
  type 
}) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<TextInput[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpString = otp.join('');
    if (otpString.length !== 4) {
      Alert.alert('Error', 'Please enter the complete 4-digit code');
      return;
    }
    onVerify(otpString);
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    // In real app, this would trigger resend OTP API call
    Alert.alert('Success', 'New verification code sent');
  };

  const formatEmail = (email: string) => {
    const [username, domain] = email.split('@');
    return `${username.substring(0, 3)}***@${domain}`;
  };

  const formatContact = (contact: string) => {
    if (contact.length > 4) {
      return `***${contact.slice(-4)}`;
    }
    return contact;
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
            <Ionicons name="mail-check" size={24} color="white" />
          </View>
          <Text className="text-xl font-bold text-gray-800 mb-1">Verify Your Account</Text>
          <Text className="text-gray-500 text-center text-sm">
            {type === 'register' 
              ? 'We sent a verification code to your account' 
              : 'Enter the code sent to reset your password'
            }
          </Text>
        </View>
      </View>

      {/* Contact/Email Display */}
      <View className="px-4 mb-4">
        <View className="bg-gray-50 rounded-lg p-3 items-center">
          <Text className="text-gray-600 text-xs mb-1">Code sent to:</Text>
          <Text className="text-gray-800 font-semibold text-sm">
            {contact ? formatContact(contact) : formatEmail(email)}
          </Text>
        </View>
      </View>

      {/* OTP Input */}
      <View className="px-4 mb-6">
        <Text className="text-xs font-medium text-gray-700 mb-3 text-center">
          Enter 4-digit verification code
        </Text>
        
        <View className="flex-row justify-between">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                if (ref) inputRefs.current[index] = ref;
              }}
              className="w-12 h-12 border-2 border-gray-300 rounded-lg text-center text-lg font-bold text-gray-800"
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>
      </View>

      {/* Verify Button */}
      <View className="px-4 mb-4">
        <TouchableOpacity
          className={`py-3 rounded-lg items-center ${
            otp.join('').length === 4 ? 'bg-green-500' : 'bg-gray-300'
          }`}
          onPress={handleVerify}
          disabled={otp.join('').length !== 4}
        >
          <Text className="text-white font-semibold text-base">
            {type === 'register' ? 'Verify & Create Account' : 'Reset Password'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Resend Code */}
      <View className="px-4 items-center">
        <Text className="text-gray-500 text-center mb-2 text-xs">
          Didn't receive the code?
        </Text>
        
        {canResend ? (
          <TouchableOpacity onPress={handleResend}>
            <Text className="text-green-500 font-semibold text-xs">Resend Code</Text>
          </TouchableOpacity>
        ) : (
          <Text className="text-gray-400 text-xs">
            Resend code in {timer}s
          </Text>
        )}
      </View>

      {/* Help Text */}
      <View className="flex-1 px-4 justify-end pb-4">
        <View className="bg-blue-50 rounded-lg p-3">
          <View className="flex-row items-start">
            <Ionicons name="information-circle" size={16} color={Colors.info} />
            <Text className="text-xs text-gray-600 ml-2 flex-1">
              Check your inbox and spam folder. The code expires in 10 minutes.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OTPVerificationScreen; 