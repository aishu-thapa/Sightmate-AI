
import * as Speech from 'expo-speech';
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from 'expo-speech-recognition';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { translateText } from '../translate';

export default function HomeScreen() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [language, setLanguage] = useState('Kannada');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [status, setStatus] = useState('');

  // Receive recognized speech
  useSpeechRecognitionEvent('result', (event) => {
    const transcript = event.results[0]?.transcript;

    if (transcript) {
      setInputText(transcript);
      setStatus('Speech captured!');
    }
  });

  // Update listening status
  useSpeechRecognitionEvent('end', () => {
    setIsListening(false);
  });

  // Handle speech recognition errors
  useSpeechRecognitionEvent('error', (event) => {
    setIsListening(false);
    setStatus(`Speech error: ${event.message || event.error}`);
  });

  // Start or stop microphone
  const handleMicrophone = async () => {
    if (isListening) {
      ExpoSpeechRecognitionModule.stop();
      return;
    }

    try {
      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setStatus('Microphone permission is required.');
        return;
      }

      setInputText('');
      setTranslatedText('');
      setStatus('Listening... Speak in English.');
      setIsListening(true);

      ExpoSpeechRecognitionModule.start({
        lang: 'en-IN',
        interimResults: true,
        continuous: false,
      });
    } catch (error) {
      setIsListening(false);
      setStatus('Could not start speech recognition.');
      console.log(error);
    }
  };

  // Translate text
  const prepareTranslation = async () => {
    if (!inputText.trim()) {
      setStatus('Please enter or speak some text first.');
      return;
    }

    setLoading(true);
    setStatus('Translating...');
    setTranslatedText('');

    const languageCode = language === 'Kannada' ? 'kn' : 'hi';

    try {
      const result = await translateText(inputText, languageCode);
      setTranslatedText(result);
      setStatus('Translation complete!');
    } catch (error) {
      setStatus('Translation failed. Please try again.');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Speak translated text aloud
  const speakTranslation = async () => {
    if (!translatedText.trim()) {
      setStatus('Translate some text first.');
      return;
    }

    try {
      const voices = await Speech.getAvailableVoicesAsync();
console.log('AVAILABLE VOICES:', voices);
      await Speech.stop();
      setIsSpeaking(true);
      setStatus('Speaking translated text...');

      Speech.speak(translatedText, {
        voice: language === 'Kannada' ? undefined : 'hi-IN-default',
language: language === 'Kannada' ? 'kn-IN' : 'hi-IN',
        rate: 0.85,
        onDone: () => {
          setIsSpeaking(false);
          setStatus('Finished speaking.');
        },
        onStopped: () => {
          setIsSpeaking(false);
          setStatus('Speech stopped.');
        },
        onError: () => {
          setIsSpeaking(false);
          setStatus('Could not speak this translation.');
        },
      });
    } catch (error) {
      setIsSpeaking(false);
      setStatus('Speech playback failed.');
      console.log(error);
    }
  };

  // Stop speaking
  const stopSpeaking = async () => {
    await Speech.stop();
    setIsSpeaking(false);
    setStatus('Speech stopped.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>SIGHTMATE AI</Text>
        <Text style={styles.subtitle}>Language Assistant</Text>

        <Text style={styles.heading}>Enter or speak your text</Text>

        <TextInput
          style={styles.input}
          placeholder="Type your English text here..."
          value={inputText}
          onChangeText={setInputText}
          multiline
        />

        <Pressable
          style={[
            styles.micButton,
            isListening && styles.listeningButton,
          ]}
          onPress={handleMicrophone}
        >
          <Text style={styles.buttonText}>
            {isListening ? 'Stop Listening' : '🎤 Speak'}
          </Text>
        </Pressable>

        <Text style={styles.helper}>
          Tap the microphone and speak in English.
        </Text>

        <Text style={styles.heading}>Translate into</Text>

        <View style={styles.languageRow}>
          {['Kannada', 'Hindi'].map((item) => (
            <Pressable
              key={item}
              style={[
                styles.languageButton,
                language === item && styles.selectedLanguage,
              ]}
              onPress={() => setLanguage(item)}
            >
              <Text
                style={[
                  styles.languageText,
                  language === item && styles.selectedLanguageText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          style={styles.translateButton}
          onPress={prepareTranslation}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Translating...' : 'Translate'}
          </Text>
        </Pressable>

        <Text style={styles.status}>{status}</Text>

        <Text style={styles.heading}>Translated Text</Text>

        <View style={styles.output}>
          <Text style={styles.outputText}>
            {translatedText ||
              'Your translated text will appear here.'}
          </Text>
        </View>

        <Pressable
          style={styles.speakButton}
          onPress={speakTranslation}
          disabled={!translatedText || isSpeaking}
        >
          <Text style={styles.buttonText}>🔊 Speak Translation</Text>
        </Pressable>

        <Pressable
          style={styles.stopButton}
          onPress={stopSpeaking}
          disabled={!isSpeaking}
        >
          <Text style={styles.buttonText}>⏹ Stop Speaking</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F4FF',
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#7251A6',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginBottom: 35,
  },
  heading: {
    fontSize: 17,
    fontWeight: '600',
    color: '#49356B',
    marginBottom: 12,
    marginTop: 20,
  },
  input: {
    minHeight: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 15,
    fontSize: 16,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#DDD0F2',
  },
  micButton: {
    backgroundColor: '#9575CD',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },
  listeningButton: {
    backgroundColor: '#C05B70',
  },
  helper: {
    color: '#777',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
  languageRow: {
    flexDirection: 'row',
    gap: 12,
  },
  languageButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BBA6DD',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  selectedLanguage: {
    backgroundColor: '#9575CD',
    borderColor: '#9575CD',
  },
  languageText: {
    color: '#49356B',
    fontWeight: '600',
  },
  selectedLanguageText: {
    color: '#FFFFFF',
  },
  translateButton: {
    backgroundColor: '#7251A6',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  speakButton: {
    backgroundColor: '#9575CD',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  stopButton: {
    backgroundColor: '#C05B70',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  status: {
    color: '#7251A6',
    textAlign: 'center',
    marginTop: 15,
  },
  output: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#DDD0F2',
  },
  outputText: {
    fontSize: 17,
    color: '#333',
  },
});
