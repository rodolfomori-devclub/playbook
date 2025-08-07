import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { PlaybookInfo, FearPlaybookData } from '../types';

export interface PDFData {
  playbook: PlaybookInfo;
  responses: Partial<FearPlaybookData>;
  generatedAt: string;
  userName?: string;
}

export const generatePDF = async (data: PDFData): Promise<void> => {
  try {
    // Create a temporary container for the PDF content
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.style.width = '210mm'; // A4 width
    container.style.minHeight = '297mm'; // A4 height
    container.style.backgroundColor = '#fff';
    container.style.color = '#000';
    container.style.fontFamily = 'Arial, sans-serif';
    container.style.fontSize = '12px';
    container.style.lineHeight = '1.4';
    container.style.padding = '20px';
    
    // Build PDF content
    container.innerHTML = buildPDFContent(data);
    
    // Add to DOM temporarily
    document.body.appendChild(container);
    
    // Convert to canvas
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });
    
    // Remove temporary container
    document.body.removeChild(container);
    
    // Create PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgData = canvas.toDataURL('image/png');
    
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 295; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    
    let position = 0;
    
    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    // Download PDF
    const fileName = `DevClub_${data.playbook.title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
    
  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    throw new Error('Falha na geração do PDF. Tente novamente.');
  }
};

const buildPDFContent = (data: PDFData): string => {
  const { playbook, responses } = data;
  
  return `
    <div style="max-width: 100%; margin: 0 auto;">
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #37E359; padding-bottom: 20px;">
        <h1 style="color: #37E359; font-size: 24px; margin: 0;">DevClub ReAct</h1>
        <h2 style="color: #333; font-size: 20px; margin: 10px 0;">${playbook.icon} ${playbook.title}</h2>
        <p style="color: #666; font-size: 14px; margin: 5px 0;">Protocolo Completo de Transformação</p>
        <p style="color: #999; font-size: 12px; margin: 5px 0;">Gerado em: ${new Date().toLocaleDateString('pt-BR')}</p>
      </div>

      <!-- Etapa 1: Identificação do Medo -->
      <div style="margin-bottom: 25px;">
        <h3 style="color: #37E359; font-size: 16px; margin-bottom: 10px; border-left: 4px solid #37E359; padding-left: 10px;">
          🎯 Etapa 1: Identificação do Medo
        </h3>
        
        ${responses.specificFear ? `
        <div style="margin-bottom: 15px;">
          <strong>Medo Específico:</strong>
          <p style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 5px 0;">${responses.specificFear}</p>
        </div>
        ` : ''}
        
        ${responses.fearSituations && responses.fearSituations.length > 0 ? `
        <div style="margin-bottom: 15px;">
          <strong>Situações Gatilho:</strong>
          <ul style="margin: 5px 0; padding-left: 20px;">
            ${responses.fearSituations.map(situation => `<li style="margin: 3px 0;">${situation}</li>`).join('')}
          </ul>
        </div>
        ` : ''}
        
        ${responses.fearFrequency ? `
        <div style="margin-bottom: 15px;">
          <strong>Frequência:</strong>
          <p style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 5px 0; text-transform: capitalize;">${responses.fearFrequency}</p>
        </div>
        ` : ''}
      </div>

      <!-- Etapa 2: Análise do Impacto -->
      <div style="margin-bottom: 25px;">
        <h3 style="color: #37E359; font-size: 16px; margin-bottom: 10px; border-left: 4px solid #37E359; padding-left: 10px;">
          🔍 Etapa 2: Análise do Impacto
        </h3>
        
        ${responses.negativeConsequences && responses.negativeConsequences.length > 0 ? `
        <div style="margin-bottom: 15px;">
          <strong>Consequências Negativas:</strong>
          <ul style="margin: 5px 0; padding-left: 20px;">
            ${responses.negativeConsequences.map(consequence => `<li style="margin: 3px 0;">${consequence}</li>`).join('')}
          </ul>
        </div>
        ` : ''}
        
        ${responses.lostOpportunities && responses.lostOpportunities.length > 0 ? `
        <div style="margin-bottom: 15px;">
          <strong>Oportunidades Perdidas:</strong>
          <ul style="margin: 5px 0; padding-left: 20px;">
            ${responses.lostOpportunities.map(opportunity => `<li style="margin: 3px 0;">${opportunity}</li>`).join('')}
          </ul>
        </div>
        ` : ''}
        
        ${responses.fearCost ? `
        <div style="margin-bottom: 15px;">
          <strong>Custo do Medo:</strong>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin: 10px 0;">
            ${responses.fearCost.financial ? `
            <div style="background: #f5f5f5; padding: 10px; border-radius: 5px;">
              <strong>💰 Financeiro:</strong><br/>
              ${responses.fearCost.financial}
            </div>
            ` : ''}
            ${responses.fearCost.professional ? `
            <div style="background: #f5f5f5; padding: 10px; border-radius: 5px;">
              <strong>💼 Profissional:</strong><br/>
              ${responses.fearCost.professional}
            </div>
            ` : ''}
            ${responses.fearCost.personal ? `
            <div style="background: #f5f5f5; padding: 10px; border-radius: 5px;">
              <strong>❤️ Pessoal:</strong><br/>
              ${responses.fearCost.personal}
            </div>
            ` : ''}
          </div>
        </div>
        ` : ''}
      </div>

      <!-- Etapa 3: Desconstrução do Medo -->
      <div style="margin-bottom: 25px;">
        <h3 style="color: #37E359; font-size: 16px; margin-bottom: 10px; border-left: 4px solid #37E359; padding-left: 10px;">
          🔍 Etapa 3: Desconstrução do Medo
        </h3>
        
        ${responses.factOrAssumption ? `
        <div style="margin-bottom: 15px;">
          <strong>Análise: Fato ou Suposição?</strong>
          <p style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 5px 0;">${responses.factOrAssumption}</p>
        </div>
        ` : ''}
        
        ${responses.worstScenarioRealistic ? `
        <div style="margin-bottom: 15px;">
          <strong>Pior Cenário Realista:</strong>
          <p style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 5px 0;">${responses.worstScenarioRealistic}</p>
        </div>
        ` : ''}
        
        ${responses.bestScenarioPossible ? `
        <div style="margin-bottom: 15px;">
          <strong>Melhor Cenário Possível:</strong>
          <p style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 5px 0;">${responses.bestScenarioPossible}</p>
        </div>
        ` : ''}
      </div>

      <!-- Etapa 4: Plano de Ação -->
      ${responses.minimumViableAction || responses.gradualExposureProtocol ? `
      <div style="margin-bottom: 25px;">
        <h3 style="color: #37E359; font-size: 16px; margin-bottom: 10px; border-left: 4px solid #37E359; padding-left: 10px;">
          🎯 Etapa 4: Plano de Ação Anti-Medo
        </h3>
        
        ${responses.minimumViableAction ? `
        <div style="margin-bottom: 15px;">
          <strong>Ação Mínima Viável:</strong>
          <p style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 5px 0;">${responses.minimumViableAction}</p>
        </div>
        ` : ''}
        
        ${responses.gradualExposureProtocol ? `
        <div style="margin-bottom: 15px;">
          <strong>Protocolo de Exposição Gradual:</strong>
          <div style="margin: 10px 0;">
            ${responses.gradualExposureProtocol.week1 ? `<p><strong>Semana 1:</strong> ${responses.gradualExposureProtocol.week1}</p>` : ''}
            ${responses.gradualExposureProtocol.week2 ? `<p><strong>Semana 2:</strong> ${responses.gradualExposureProtocol.week2}</p>` : ''}
            ${responses.gradualExposureProtocol.week3 ? `<p><strong>Semana 3:</strong> ${responses.gradualExposureProtocol.week3}</p>` : ''}
            ${responses.gradualExposureProtocol.week4 ? `<p><strong>Semana 4:</strong> ${responses.gradualExposureProtocol.week4}</p>` : ''}
            ${responses.gradualExposureProtocol.week5 ? `<p><strong>Semana 5:</strong> ${responses.gradualExposureProtocol.week5}</p>` : ''}
          </div>
        </div>
        ` : ''}
        
        ${responses.mentalReprogramming ? `
        <div style="margin-bottom: 15px;">
          <strong>Reprogramação Mental:</strong>
          <div style="margin: 10px 0;">
            ${responses.mentalReprogramming.negative1 && responses.mentalReprogramming.positive1 ? `
            <p>❌ "${responses.mentalReprogramming.negative1}" → ✅ "${responses.mentalReprogramming.positive1}"</p>
            ` : ''}
            ${responses.mentalReprogramming.negative2 && responses.mentalReprogramming.positive2 ? `
            <p>❌ "${responses.mentalReprogramming.negative2}" → ✅ "${responses.mentalReprogramming.positive2}"</p>
            ` : ''}
            ${responses.mentalReprogramming.negative3 && responses.mentalReprogramming.positive3 ? `
            <p>❌ "${responses.mentalReprogramming.negative3}" → ✅ "${responses.mentalReprogramming.positive3}"</p>
            ` : ''}
          </div>
        </div>
        ` : ''}
      </div>
      ` : ''}

      <!-- Footer -->
      <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
        <p><strong>DevClub ReAct - Protocolo de Transformação</strong></p>
        <p>"O medo é um bug no seu sistema operacional mental. Este protocolo é o patch que vai corrigir esse bug e liberar sua verdadeira performance."</p>
        <p style="margin-top: 10px;">© DevClub Protocol Team</p>
      </div>
    </div>
  `;
}; 