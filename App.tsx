import React, { useState, useRef } from 'react';
import { Download, FileText, Settings, User, DollarSign, Calendar, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { ContractData } from './types';
import { INITIAL_DATA } from './constants';
import { InputGroup } from './components/InputGroup';
import { ContractPreview } from './components/ContractPreview';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const App: React.FC = () => {
  const [data, setData] = useState<ContractData>(INITIAL_DATA);
  const [activeSection, setActiveSection] = useState<string>('parties');
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleGeneratePDF = async () => {
    if (!previewRef.current) return;
    
    setIsGenerating(true);
    try {
      // Temporarily remove yellow highlights for PDF
      const highlights = previewRef.current.querySelectorAll('.bg-yellow-50');
      highlights.forEach(el => el.classList.remove('bg-yellow-50'));

      // Find all page elements
      const pages = previewRef.current.querySelectorAll('.contract-page');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = 210;
      const pdfHeight = 297;

      for (let i = 0; i < pages.length; i++) {
        const pageElement = pages[i] as HTMLElement;
        
        // Add page to PDF (skip adding page for the first one as jsPDF starts with one)
        if (i > 0) {
          pdf.addPage();
        }

        const canvas = await html2canvas(pageElement, {
          scale: 2, // Higher resolution
          useCORS: true,
          logging: false,
          windowWidth: pageElement.scrollWidth,
          windowHeight: pageElement.scrollHeight
        });

        const imgData = canvas.toDataURL('image/png');
        
        // Fit to A4
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      }

      // Restore highlights
      highlights.forEach(el => el.classList.add('bg-yellow-50'));

      pdf.save('AI-Consulting-Contract.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('خطا در تولید PDF. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? '' : section);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      {/* Sidebar - Form */}
      <div className="w-full md:w-[450px] bg-white shadow-xl z-10 flex flex-col h-screen overflow-hidden border-l border-slate-200">
        <div className="p-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-indigo-700">
            <FileText className="w-6 h-6" />
            <h1 className="font-bold text-lg">قرارداد هوش مصنوعی</h1>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <p className="text-sm text-slate-500 mb-4">
            اطلاعات زیر را تکمیل کنید تا قرارداد شما به‌صورت خودکار تنظیم شود.
          </p>

          {/* Section 1: Parties */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button 
              onClick={() => toggleSection('parties')}
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-2 font-medium text-indigo-900">
                <User className="w-4 h-4" />
                <span>۱. طرفین قرارداد</span>
              </div>
              {activeSection === 'parties' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {activeSection === 'parties' && (
              <div className="p-3 bg-white space-y-3">
                <InputGroup label="تاریخ قرارداد" name="contractDate" value={data.contractDate} onChange={handleChange} placeholder="۱۴۰۳/۰۱/۰۱" />
                
                <div className="my-2 border-t border-slate-100 pt-2">
                  <span className="text-xs font-bold text-indigo-500 block mb-2">مشخصات مشاور</span>
                  <InputGroup label="نام مشاور/شرکت" name="consultantName" value={data.consultantName} onChange={handleChange} />
                  <InputGroup label="شماره ملی/ثبت" name="consultantId" value={data.consultantId} onChange={handleChange} />
                  <InputGroup label="آدرس" name="consultantAddress" value={data.consultantAddress} onChange={handleChange} multiline />
                </div>

                <div className="my-2 border-t border-slate-100 pt-2">
                  <span className="text-xs font-bold text-indigo-500 block mb-2">مشخصات کارفرما</span>
                  <InputGroup label="نام کارفرما/شرکت" name="clientName" value={data.clientName} onChange={handleChange} />
                  <InputGroup label="شماره ملی/ثبت" name="clientId" value={data.clientId} onChange={handleChange} />
                  <InputGroup label="آدرس" name="clientAddress" value={data.clientAddress} onChange={handleChange} multiline />
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Services */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button 
              onClick={() => toggleSection('services')}
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-2 font-medium text-indigo-900">
                <Briefcase className="w-4 h-4" />
                <span>۲. موضوع خدمات</span>
              </div>
              {activeSection === 'services' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {activeSection === 'services' && (
              <div className="p-3 bg-white">
                <InputGroup label="خدمت شماره ۱" name="service1" value={data.service1} onChange={handleChange} />
                <InputGroup label="خدمت شماره ۲" name="service2" value={data.service2} onChange={handleChange} />
                <InputGroup label="خدمت شماره ۳" name="service3" value={data.service3} onChange={handleChange} />
                <InputGroup label="خدمت شماره ۴ (اختیاری)" name="service4" value={data.service4} onChange={handleChange} />
              </div>
            )}
          </div>

          {/* Section 3: Timeline */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button 
              onClick={() => toggleSection('timeline')}
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-2 font-medium text-indigo-900">
                <Calendar className="w-4 h-4" />
                <span>۳. زمان‌بندی و فازها</span>
              </div>
              {activeSection === 'timeline' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {activeSection === 'timeline' && (
              <div className="p-3 bg-white">
                 <div className="grid grid-cols-2 gap-2">
                  <InputGroup label="تاریخ شروع" name="startDate" value={data.startDate} onChange={handleChange} />
                  <InputGroup label="تاریخ پایان" name="endDate" value={data.endDate} onChange={handleChange} />
                </div>
                
                <div className="mt-2 space-y-2 border-t border-slate-100 pt-2">
                  <InputGroup label="عنوان فاز اول" name="phase1Title" value={data.phase1Title} onChange={handleChange} />
                  <InputGroup label="تاریخ تحویل فاز ۱" name="phase1Date" value={data.phase1Date} onChange={handleChange} />
                  
                  <InputGroup label="عنوان فاز دوم" name="phase2Title" value={data.phase2Title} onChange={handleChange} />
                  <InputGroup label="تاریخ تحویل فاز ۲" name="phase2Date" value={data.phase2Date} onChange={handleChange} />

                  <InputGroup label="عنوان فاز نهایی" name="finalPhaseTitle" value={data.finalPhaseTitle} onChange={handleChange} />
                  <InputGroup label="تاریخ تحویل نهایی" name="finalPhaseDate" value={data.finalPhaseDate} onChange={handleChange} />
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Financials */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button 
              onClick={() => toggleSection('financials')}
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-2 font-medium text-indigo-900">
                <DollarSign className="w-4 h-4" />
                <span>۴. مبلغ و پرداخت</span>
              </div>
              {activeSection === 'financials' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {activeSection === 'financials' && (
              <div className="p-3 bg-white">
                <InputGroup label="مبلغ کل (ریال/تومان)" name="totalAmount" value={data.totalAmount} onChange={handleChange} />
                <InputGroup label="درصد/مبلغ پیش‌پرداخت" name="prepaymentAmount" value={data.prepaymentAmount} onChange={handleChange} />
                <div className="grid grid-cols-2 gap-2">
                   <InputGroup label="مرحله اول" name="step1Amount" value={data.step1Amount} onChange={handleChange} />
                   <InputGroup label="شرط پرداخت" name="step1Trigger" value={data.step1Trigger} onChange={handleChange} placeholder="تایید فاز..." />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <InputGroup label="تسویه نهایی" name="finalPaymentAmount" value={data.finalPaymentAmount} onChange={handleChange} />
                  <InputGroup label="مهلت تسویه (روز)" name="finalPaymentDays" value={data.finalPaymentDays} onChange={handleChange} type="number" />
                </div>
              </div>
            )}
          </div>

          {/* Section 5: Legal */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button 
              onClick={() => toggleSection('legal')}
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-2 font-medium text-indigo-900">
                <Settings className="w-4 h-4" />
                <span>۵. تنظیمات حقوقی</span>
              </div>
              {activeSection === 'legal' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {activeSection === 'legal' && (
              <div className="p-3 bg-white">
                <InputGroup label="تضمین دقت مدل (مثلاً 85%)" name="accuracyRate" value={data.accuracyRate} onChange={handleChange} />
                <InputGroup label="مدت محرمانگی (سال)" name="ndaDuration" value={data.ndaDuration} onChange={handleChange} type="number" />
                <InputGroup label="مهلت اخطار فسخ (روز)" name="terminationNoticeDays" value={data.terminationNoticeDays} onChange={handleChange} type="number" />
                <InputGroup label="مرجع حل اختلاف" name="arbitrator" value={data.arbitrator} onChange={handleChange} />
              </div>
            )}
          </div>

        </div>

        {/* Generate Button */}
        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
          <button
            onClick={handleGeneratePDF}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 px-4 rounded-lg font-bold transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            {isGenerating ? (
              <span>در حال ساخت PDF...</span>
            ) : (
              <>
                <Download className="w-5 h-5" />
                <span>دانلود فایل PDF قرارداد</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content - Preview */}
      <div className="flex-1 overflow-y-auto bg-slate-100 p-4 md:p-8 flex items-start justify-center">
        <div className="w-full scale-[0.8] md:scale-100 origin-top transition-transform">
           <div className="mb-2 text-center text-slate-400 text-sm md:hidden">
              برای مشاهده کامل زوم کنید
           </div>
           <ContractPreview ref={previewRef} data={data} />
        </div>
      </div>
    </div>
  );
};

export default App;