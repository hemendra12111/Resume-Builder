import { Injectable } from '@angular/core';

interface AIResponse {
  suggestion: string;
}

@Injectable({
  providedIn: 'root',
})
export class AIAssistantService {
  private apiEndpoint = 'https://api.openai.com/v1/chat/completions';
  private apiKey = ''; // Set your API key via environment

  constructor() {
    // Load API key from environment or localStorage
    this.apiKey = this.getApiKey();
  }

  private getApiKey(): string {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem('openai_api_key') || '';
    }
    return '';
  }

  setApiKey(key: string) {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('openai_api_key', key);
    }
    this.apiKey = key;
  }

  async getSuggestion(fieldName: string, value: string): Promise<string> {
    if (!this.apiKey) {
      return this.getLocalSuggestion(fieldName, value);
    }

    try {
      const prompt = this.buildPrompt(fieldName, value);
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a professional resume writer. Provide concise, impactful suggestions for resume content.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          max_tokens: 150,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        return this.getLocalSuggestion(fieldName, value);
      }

      const data = (await response.json()) as { choices: Array<{ message: { content: string } }> };
      return data.choices[0]?.message?.content?.trim() || value;
    } catch {
      return this.getLocalSuggestion(fieldName, value);
    }
  }

  async improveSummary(text: string): Promise<string> {
    if (!this.apiKey) {
      return this.getLocalSummaryImprovement(text);
    }

    try {
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content:
                'You are an expert resume writer. Improve the provided summary to be more impactful and professional.',
            },
            {
              role: 'user',
              content: `Improve this resume summary: "${text}". Keep it under 100 words.`,
            },
          ],
          max_tokens: 150,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        return this.getLocalSummaryImprovement(text);
      }

      const data = (await response.json()) as { choices: Array<{ message: { content: string } }> };
      return data.choices[0]?.message?.content?.trim() || text;
    } catch {
      return this.getLocalSummaryImprovement(text);
    }
  }

  private buildPrompt(fieldName: string, value: string): string {
    const prompts: { [key: string]: string } = {
      summary: `Enhance this resume summary to be more impactful: "${value}"`,
      description: `Improve this job description to be more achievement-focused: "${value}"`,
      'experience.role': `Suggest a better job title format for: "${value}"`,
      'projects.title': `Suggest a more professional project title: "${value}"`,
    };

    return prompts[fieldName] || `Improve this resume content: "${value}"`;
  }

  private getLocalSuggestion(fieldName: string, value: string): string {
    const suggestions: { [key: string]: (val: string) => string } = {
      summary: (val) => this.suggestSummary(val),
      'experience.description': (val) => this.suggestExperienceText(val),
      'projects.description': (val) => this.suggestProjectText(val),
    };

    const suggester = suggestions[fieldName];
    return suggester ? suggester(value) : value;
  }

  private getLocalSummaryImprovement(text: string): string {
    const actionWords = [
      'Dedicated',
      'Experienced',
      'Results-driven',
      'Detail-oriented',
      'Accomplished',
      'Skilled',
    ];
    const random = actionWords[Math.floor(Math.random() * actionWords.length)];
    return `${random} professional with expertise in ${text}`;
  }

  private suggestSummary(text: string): string {
    return `Dedicated professional with strong background in ${text}.`;
  }

  private suggestExperienceText(text: string): string {
    if (text.toLowerCase().includes('responsible')) {
      return text.replace('Responsible for', 'Led, managed, and executed');
    }
    if (text.length < 50) {
      return `${text} - measured impact and delivered results`; 
    }
    return text;
  }

  private suggestProjectText(text: string): string {
    return text.length > 0 ? text : 'Developed a full-stack solution with modern technologies';
  }
}
