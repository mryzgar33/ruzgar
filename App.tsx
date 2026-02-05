import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ToolType } from './types';
import { PdfTool } from './components/PdfTool';
import { VideoTool } from './components/VideoTool';
import { AiAssistant, BgRemover } from './components/AiTools';
import { Grid, Zap, Shield, Globe } from 'lucide-react';

export default function App() {
  const [currentTool, setCurrentTool] = useState<ToolType>(ToolType.DASHBOARD);

  const renderContent = () => {
    switch (currentTool) {
      case ToolType.PDF_CONVERTER:
        return <PdfTool />;
      case ToolType.VIDEO_DOWNLOADER:
        return <VideoTool />;
      case ToolType.AI_ASSISTANT:
        return <AiAssistant />;
      case ToolType.BG_REMOVER:
        return <BgRemover />;
      case ToolType.DASHBOARD:
      default:
        return (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center space-y-4 py-10">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Web <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">2.0</span> Araç Kutusu
              </h1>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                Tek bir platformda video indirme, PDF dönüştürme ve yapay zeka araçları.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  id: ToolType.PDF_CONVERTER, 
                  title: 'Resimden PDF', 
                  desc: 'Toplu yükle, tek PDF veya ZIP yap.',
                  color: 'bg-blue-500'
                },
                { 
                  id: ToolType.VIDEO_DOWNLOADER, 
                  title: 'Medya İndirici', 
                  desc: 'Video ve müzikleri anında indir.',
                  color: 'bg-pink-500'
                },
                { 
                  id: ToolType.BG_REMOVER, 
                  title: 'Arka Plan Silici', 
                  desc: 'Fotoğrafları yapay zeka ile temizle.',
                  color: 'bg-green-500'
                },
                { 
                  id: ToolType.AI_ASSISTANT, 
                  title: 'Gemini AI', 
                  desc: 'Akıllı asistan ile sohbet et.',
                  color: 'bg-purple-500'
                }
              ].map((card) => (
                <div 
                  key={card.id}
                  onClick={() => setCurrentTool(card.id)}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer group hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 ${card.color} rounded-xl mb-4 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Grid size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{card.title}</h3>
                  <p className="text-gray-500">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 border-t border-gray-200 pt-12">
               <div className="flex flex-col items-center text-center p-4">
                 <div className="bg-blue-100 p-3 rounded-full text-blue-600 mb-3"><Zap /></div>
                 <h4 className="font-bold">Hızlı İşlem</h4>
                 <p className="text-sm text-gray-500">Tarayıcı tabanlı anında sonuç.</p>
               </div>
               <div className="flex flex-col items-center text-center p-4">
                 <div className="bg-green-100 p-3 rounded-full text-green-600 mb-3"><Shield /></div>
                 <h4 className="font-bold">Güvenli</h4>
                 <p className="text-sm text-gray-500">Dosyalarınız güvende.</p>
               </div>
               <div className="flex flex-col items-center text-center p-4">
                 <div className="bg-purple-100 p-3 rounded-full text-purple-600 mb-3"><Globe /></div>
                 <h4 className="font-bold">Web 2.0</h4>
                 <p className="text-sm text-gray-500">Modern ve kullanıcı dostu arayüz.</p>
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout currentTool={currentTool} onNavigate={setCurrentTool}>
      {renderContent()}
    </Layout>
  );
}