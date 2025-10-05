# 💕 8 Months Anniversary Digital Gift App 💕

A beautiful, interactive digital love letter with games, memories, and romantic animations. This is a standalone HTML/CSS/JavaScript application that creates a personalized anniversary gift.

## ✨ Features

### 🔐 Lock Screen & Security
- **Password Protection**: Enter "Ameera" to unlock (customizable)
- **Playful Hints**: Shows hint on incorrect password attempts
- **Smooth Animations**: Gentle shake animation for wrong passwords
- **Falling Hearts**: Beautiful animated background

### 💌 Love Letter
- **Typewriter Effect**: Letter types out word-by-word
- **Personalized Content**: Customizable names and memories
- **Romantic Design**: Soft colors and elegant typography
- **Photo Collage**: Interactive photo memories around the letter

### 🎮 Interactive Games
1. **Memory Match Game**: Find matching love emojis
2. **Jigsaw Puzzle**: 9-piece puzzle with special photo
3. **Love Quiz**: 5 questions about your relationship
4. **Photo Memories**: Click photos to see full-size with captions

### 🎵 Audio & Effects
- **Background Music**: Soft romantic music (customizable)
- **Sound Effects**: Unlock chime, success sounds
- **Audio Controls**: Mute/unmute toggle
- **Volume Control**: Low default volume for subtlety

### 🎨 Visual Design
- **Romantic Palette**: Warm pinks, lavender, cream
- **Smooth Animations**: Easing on all transitions
- **Mobile Responsive**: Works on all devices
- **Accessibility**: Keyboard navigation, alt text, high contrast

## 🚀 How to Use

### Quick Start
1. **Open the App**: Double-click `index.html` to open in your browser
2. **Enter Password**: Type "Ameera" to unlock the gift
3. **Explore**: Click photos, play games, read the letter
4. **Personalize**: Replace placeholder files with your photos

### Personalization Guide

#### 📸 Adding Your Photos
1. Navigate to the `assets/` folder
2. Replace these files with your photos:
   - `photo1.jpg` - First special memory
   - `photo2.jpg` - Second cherished moment  
   - `photo3.jpg` - Third favorite memory
   - `photo4.jpg` - Fourth happy moment
   - `special.jpg` - Special photo for puzzle game

#### 🎵 Adding Your Music
1. Replace `assets/music.mp3` with your romantic song
2. Keep file size under 5MB for best performance
3. Music will loop softly in the background

#### ✏️ Customizing Content
Edit `script.js` to personalize:

```javascript
// Change the password
this.password = "Ameera"; // Change to your desired password

// Edit the love letter
this.letterText = `Your personalized love letter here...`;

// Update memories
this.memories = [
    "Your first memory here",
    "Your second memory here",
    // Add more memories
];

// Modify quiz questions
this.quizQuestions = [
    {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correct: 0 // Index of correct answer
    },
    // Add more questions
];
```

## 📁 File Structure

```
8months3/
├── index.html          # Main HTML file
├── styles.css         # All styling and animations
├── script.js          # Interactive functionality
├── README.md          # This file
└── assets/           # Media files
    ├── README.md      # Personalization instructions
    ├── photo1.jpg     # Memory photo 1
    ├── photo2.jpg     # Memory photo 2
    ├── photo3.jpg     # Memory photo 3
    ├── photo4.jpg     # Memory photo 4
    ├── special.jpg    # Special puzzle photo
    └── music.mp3      # Background music
```

## 🎯 Game Instructions

### Memory Match Game
- Click cards to flip them and find matching love emojis
- Complete all 4 matches to win
- Perfect score reveals a special message

### Jigsaw Puzzle
- Click pieces to move them to the empty space
- Complete the 9-piece puzzle to reveal a surprise message
- Only adjacent pieces can be moved

### Love Quiz
- Answer 5 questions about your relationship
- Score 3+ for a special message
- Perfect score (5/5) unlocks the best message

## 🎨 Customization Options

### Colors & Theme
Edit `styles.css` to change:
- Background gradients
- Button colors
- Text colors
- Animation speeds

### Animations
Modify animation durations in CSS:
```css
.heart-animation {
    animation: heartPulse 2s ease-in-out infinite; /* Change 2s to your preference */
}
```

### Layout
Adjust responsive breakpoints:
```css
@media (max-width: 768px) {
    /* Mobile styles */
}
```

## 🔧 Technical Details

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires JavaScript enabled

### Performance
- Optimized for smooth 60fps animations
- Lazy loading for images
- Efficient memory management
- Responsive design for all screen sizes

### Accessibility Features
- Keyboard navigation support
- Alt text for all images
- High contrast text
- Screen reader friendly
- Focus indicators for interactive elements

## 🎁 Final Features

### Celebration Screen
- Appears after completing all games
- Animated heart with pulsing effect
- Downloadable poem feature
- "8 months and forever to go" message

### Download Feature
- Generates a text file with the love letter
- Automatic download when clicking "Download Our Poem"
- Includes all the romantic content

## 💝 Tips for Best Experience

1. **Use High-Quality Photos**: 400x400px or larger for best results
2. **Choose Meaningful Music**: Pick a song special to your relationship
3. **Test on Mobile**: Ensure it works well on phones and tablets
4. **Personalize Everything**: Names, memories, quiz questions
5. **Keep It Romantic**: Maintain the sweet, loving tone throughout

## 🐛 Troubleshooting

### Common Issues
- **Photos not showing**: Check file names match exactly (photo1.jpg, etc.)
- **Music not playing**: Ensure file is MP3 format and under 5MB
- **Games not working**: Check that JavaScript is enabled
- **Mobile issues**: Try landscape mode for better experience

### Browser Issues
- **Chrome**: Should work perfectly
- **Firefox**: May need to allow autoplay for music
- **Safari**: May require user interaction for audio
- **Mobile**: Touch events work best

## 💕 Enjoy Your Anniversary Gift!

This digital gift is designed to be:
- **Personal**: Fully customizable with your photos and memories
- **Interactive**: Engaging games and animations
- **Romantic**: Beautiful design and heartfelt content
- **Memorable**: A keepsake you can treasure forever

Happy 8 months anniversary! Here's to many more months of love! 💖

---

*Created with love for your special someone* ❤️
