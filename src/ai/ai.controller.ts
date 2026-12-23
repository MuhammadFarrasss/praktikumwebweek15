import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { IsString } from 'class-validator';
import Groq from 'groq-sdk';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

class ParseDto {
  @IsString()
  text: string;
}

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  @Post('parse')
  async parse(@Body() dto: ParseDto) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return { title: dto.text, description: 'Dibuat dari input teks' };
    }
    const groq = new Groq({ apiKey });
    const res = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'Extract task from user sentence. Respond ONLY JSON: {"title":"...","description":"..."}',
        },
        { role: 'user', content: dto.text },
      ],
    });
    try {
      return JSON.parse(res.choices[0].message.content || '{}');
    } catch {
      return { title: dto.text, description: '' };
    }
  }
}