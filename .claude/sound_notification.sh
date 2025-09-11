#!/bin/bash

# Sound notification script for Claude Code
# Plays a sound when Claude needs attention

# On macOS, use system sounds
if [[ "$OSTYPE" == "darwin"* ]]; then
    # Play a system sound - you can choose from:
    # Basso, Blow, Bottle, Frog, Funk, Glass, Hero, Morse, Ping, Pop, Purr, Sosumi, Submarine, Tink
    afplay /System/Library/Sounds/Submarine.aiff
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # On Linux, try different sound methods
    if command -v paplay &> /dev/null; then
        paplay /usr/share/sounds/alsa/Front_Left.wav 2>/dev/null
    elif command -v aplay &> /dev/null; then
        aplay /usr/share/sounds/alsa/Front_Left.wav 2>/dev/null
    elif command -v espeak &> /dev/null; then
        espeak "Claude needs attention" 2>/dev/null
    else
        # Fallback: system beep
        echo -e '\a'
    fi
else
    # Fallback for other systems
    echo -e '\a'
fi

# Optional: Also show visual notification
if command -v notify-send &> /dev/null; then
    notify-send 'Claude Code' 'Awaiting your input'
fi