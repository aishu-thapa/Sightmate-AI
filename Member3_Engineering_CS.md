# SightMate AI
## Member 3 – Engineering CS

### 1. React Native and Expo

React Native is an open-source framework used to develop Android and iOS applications using JavaScript.

Expo is a framework that simplifies React Native development by providing tools and libraries for building, testing and running mobile applications.

**Applications in SightMate AI:**
- Developing the Android application.
- Creating an accessible user interface.
- Integrating camera functionality.
- Supporting voice-based interaction.
- Testing the application.

### 2. App Navigation

App navigation allows users to move between different screens of an application.

SightMate AI will include the following screens:

- Home Screen
- Camera Screen
- Object Detection Screen
- Text Reading Screen
- Settings Screen

**Navigation Features:**
- Simple navigation buttons.
- Voice-guided instructions.
- Easy access to important features.
- Accessible interface for visually impaired users.

### 3. Camera Access

The camera is an important component of SightMate AI. It captures images of the surroundings and allows the AI system to process visual information.

The Expo Camera library (expo-camera) can be used to integrate camera functionality.

**Camera Features:**
- Identify nearby objects and people.
- Detect obstacles.
- Capture text from books and documents.
- Process images using AI.
- Provide descriptions through voice output.

**Implementation Steps:**
1. Install the Expo Camera package.
2. Request camera permission.
3. Check camera permissions.
4. Display the camera preview.
5. Capture images.
6. Send images for AI processing.
7. Convert the generated descriptions into voice output.

### 4. UI Design – Home Screen

The Home Screen is the main interface of SightMate AI.

**Components:**
- SightMate AI logo.
- Welcome message.
- Identify Objects button.
- Read Text button.
- Detect Obstacles button.
- Voice Assistance button.

**Proposed Home Screen Layout:**

--------------------------------

SIGHTMATE AI

Welcome to SightMate AI

How can I help you today?

[ Identify Objects ]

[ Read Text ]

[ Detect Obstacles ]

[ Voice Assistance ]

--------------------------------

### 5. UI Design – Camera Screen

The Camera Screen allows users to capture images of their surroundings.

**Components:**
- Live camera preview.
- Capture image button.
- Flash option.
- Switch camera option.
- Voice assistance.
- Back button.

**Proposed Camera Screen Layout:**

--------------------------------

CAMERA SCREEN

LIVE CAMERA VIEW

[ Capture Image ]

[ Voice Assistance ]

[ Back ]

--------------------------------

### 6. Voice Assistance Integration

Voice assistance helps visually impaired users interact with SightMate AI without depending entirely on visual elements.

**Features:**
- Read detected text aloud.
- Announce identified objects.
- Provide obstacle warnings.
- Describe nearby surroundings.
- Give voice-based instructions.

### 7. Technologies Required

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing |
| JavaScript | Programming language |
| React Navigation | Screen navigation |
| Expo Camera | Camera integration |
| AI and Computer Vision | Object and obstacle detection |
| Text-to-Speech | Voice assistance |
| Speech Recognition | Voice-based interaction |

### 8. Development Plan

1. Set up the development environment using Node.js and Expo.
2. Create the React Native project.
3. Design the Home Screen.
4. Develop the Camera Screen.
5. Implement screen navigation.
6. Integrate camera permissions.
7. Connect camera input with the AI processing system.
8. Implement voice assistance.
9. Integrate object detection and text recognition.
10. Test the application on Android devices.

### 9. Expected Outcome

SightMate AI aims to provide an accessible Android application that helps visually impaired people understand and interact with their surroundings.

The application will use artificial intelligence, computer vision and voice assistance to identify objects, recognize text, detect obstacles and describe nearby surroundings.

### 10. Conclusion

SightMate AI combines mobile application development, artificial intelligence, computer vision and voice assistance to support visually impaired individuals.

React Native and Expo can be used to develop its Android interface, while camera integration and AI processing provide its core assistive functionalities.

The main objective is to improve independence, accessibility and safety in everyday activities.

### References

- React Native: https://reactnative.dev/
- Expo: https://docs.expo.dev/
- Expo Camera: https://docs.expo.dev/versions/latest/sdk/camera/
- React Navigation: https://reactnavigation.org/
