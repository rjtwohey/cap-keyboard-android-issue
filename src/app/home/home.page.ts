import { Component } from '@angular/core';

interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  newMessage: string = '';
  messages: ChatMessage[] = [
    {
      id: 1,
      text: 'Hello! How are you doing today?',
      isUser: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    },
    {
      id: 2,
      text: "Hi there! I'm doing great, thanks for asking!",
      isUser: true,
      timestamp: new Date(Date.now() - 1000 * 60 * 9), // 9 minutes ago
    },
    {
      id: 3,
      text: "That's wonderful to hear! What are you working on today?",
      isUser: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 8), // 8 minutes ago
    },
    {
      id: 4,
      text: "I'm building a chat interface with Ionic. It's really fun!",
      isUser: true,
      timestamp: new Date(Date.now() - 1000 * 60 * 7), // 7 minutes ago
    },
    {
      id: 5,
      text: 'That sounds exciting! Ionic is a great framework for mobile development.',
      isUser: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    },
  ];

  constructor() {}

  sendMessage() {
    if (this.newMessage.trim()) {
      const message: ChatMessage = {
        id: this.messages.length + 1,
        text: this.newMessage.trim(),
        isUser: true,
        timestamp: new Date(),
      };
      this.messages.push(message);
      this.newMessage = '';

      // Simulate a response after a short delay
      setTimeout(() => {
        const responses = [
          "That's interesting!",
          'Tell me more about that.',
          'I see what you mean.',
          'Thanks for sharing!',
          'How do you feel about that?',
        ];
        const randomResponse =
          responses[Math.floor(Math.random() * responses.length)];
        const responseMessage: ChatMessage = {
          id: this.messages.length + 1,
          text: randomResponse,
          isUser: false,
          timestamp: new Date(),
        };
        this.messages.push(responseMessage);
      }, 1000);
    }
  }

  onKeyPress(event: any) {
    if (event.key === 'Enter') {
      this.sendMessage();
    }
  }
}
