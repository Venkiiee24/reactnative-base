import { View, Text, TextInput, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const Login = () => {
    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 justify-center px-6">

                {/* Header */}
                <View className="mb-10">
                    <Text className="text-3xl font-bold text-gray-900">Welcome back</Text>
                    <Text className="text-base text-gray-500 mt-2">Sign in to your account</Text>
                </View>

                {/* Inputs */}
                <View className="gap-4 mb-6">
                    <TextInput
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 bg-gray-50"
                        placeholder="Email"
                        placeholderTextColor="#9ca3af"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <TextInput
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 bg-gray-50"
                        placeholder="Password"
                        placeholderTextColor="#9ca3af"
                        secureTextEntry
                    />
                </View>

                {/* Forgot password */}
                <TouchableOpacity className="self-end mb-8">
                    <Text className="text-sm text-blue-600 font-medium">Forgot password?</Text>
                </TouchableOpacity>

                {/* Login button */}
                <TouchableOpacity className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4">
                    <Text className="text-white font-semibold text-base">Sign in</Text>
                </TouchableOpacity>

                {/* Register link */}
                <View className="flex-row justify-center mt-4">
                    <Text className="text-gray-500 text-sm">Don't have an account? </Text>
                    <TouchableOpacity>
                        <Text className="text-blue-600 text-sm font-medium">Sign up</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    )
}

export default Login