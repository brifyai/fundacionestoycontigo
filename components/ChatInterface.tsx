import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, ArrowRight } from './Icons';
import { sendMessageStream } from '../services/gemini';
import { Message } from '../types';
import { SUGGESTED_PROMPTS } from '../constants';

interface ChatInterfaceProps {
  initialPrompt?: string;
  onBack: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialPrompt, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(initialPrompt || '');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText]);

  useEffect(() => {
    if (initialPrompt && messages.length === 0 && !isLoading) {
        handleSend(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setStreamingText('');

    try {
      const stream = sendMessageStream(text);
      let fullResponse = '';
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setStreamingText(fullResponse);
      }

      setMessages(prev => [...prev, { role: 'model', text: fullResponse }]);
      setStreamingText('');
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Lo siento, tengo problemas de conexión en este momento. Inténtalo de nuevo más tarde.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-4xl mx-auto bg-gray-900/50 rounded-2xl border border-gray-800 backdrop-blur-sm overflow-hidden shadow-2xl">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center overflow-hidden border-2 border-blue-400">
             {/* Placeholder for Mark's face */}
             <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white">Asistente Estoy Contigo</h3>
            <p className="text-xs text-blue-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              En línea & Listo para ayudar
            </p>
          </div>
        </div>
        <button onClick={onBack} className="text-gray-400 hover:text-white text-sm transition-colors px-3 py-1 rounded-md hover:bg-gray-800">
          Volver al Inicio
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-hide">
        {messages.length === 0 && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-60">
             <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                <Bot className="w-8 h-8 text-blue-500" />
             </div>
             <p className="text-xl font-medium text-gray-300">"¿En qué puedo ayudarte hoy?"</p>
             <p className="text-sm text-gray-500 mt-2">Pregúntame sobre seguridad digital, talleres o educación.</p>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8 w-full max-w-lg">
                {SUGGESTED_PROMPTS.map((prompt, idx) => (
                    <button 
                        key={idx}
                        onClick={() => handleSend(prompt)}
                        className="text-left p-3 text-sm bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-all text-gray-300 hover:text-white hover:border-blue-500/50"
                    >
                        {prompt}
                    </button>
                ))}
             </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
               <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center border border-blue-400 text-xs font-bold">
                 <Bot className="w-4 h-4 text-white" />
               </div>
            )}
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-gray-800 text-gray-100 rounded-bl-none border border-gray-700'
            }`}>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0 flex items-center justify-center border border-gray-600">
                <User className="w-4 h-4 text-gray-300" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4 justify-start">
             <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center border border-blue-400 text-xs font-bold">
                <Bot className="w-4 h-4 text-white" />
             </div>
             <div className="bg-gray-800 text-gray-100 rounded-2xl rounded-bl-none p-4 border border-gray-700 max-w-[80%]">
               {streamingText ? (
                 <p className="whitespace-pre-wrap leading-relaxed">{streamingText}</p>
               ) : (
                 <div className="flex gap-1 items-center h-6">
                   <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                   <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                   <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                 </div>
               )}
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-gray-900 border-t border-gray-800">
        <div className="relative max-w-3xl mx-auto">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Pregunta algo..."
            className="w-full bg-gray-800 text-white rounded-xl pl-4 pr-12 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700 resize-none h-[60px] scrollbar-hide"
          />
          <button 
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
        <p className="text-center text-xs text-gray-500 mt-2">
            La IA simula ser un asistente. No reemplaza el consejo legal o profesional.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;