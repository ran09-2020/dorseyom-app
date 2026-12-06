import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Check, Binoculars, HelpCircle, Camera, BookOpen, AlertTriangle, Lightbulb } from 'lucide-react';
import logoBirds from '@/assets/logo-birds.jpg';

export function OnboardingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    // Check if the user opted out
    const hideOnboarding = localStorage.getItem('hideOnboarding');
    if (!hideOnboarding) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    if (dontShowAgain) {
      localStorage.setItem('hideOnboarding', 'true');
    }
    setIsOpen(false);
  };

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  if (!isOpen) return null;

  const slides = [
    {
      title: 'ברוכים הבאים',
      content: (
        <div className="flex flex-col items-center text-center space-y-4">
          <img src={logoBirds} alt="שפת הציפורים" className="max-w-[150px] sm:max-w-[280px] w-full rounded-xl mx-auto drop-shadow-sm mb-2 sm:mb-4" />
          <h2 className="text-base sm:text-2xl font-bold text-forest mt-1 sm:mt-2">מגדיר הדורסים של שפת הציפורים</h2>
          <p className="text-gray-600 text-xs sm:text-lg">
            כלי עזר ראשוני לזיהוי דורסים בתעופה בישראל
          </p>
        </div>
      )
    },
    {
      title: 'מה הסיפור שלכם?',
      content: (
        <div className="flex flex-col w-fit max-w-full mx-auto text-right space-y-2.5 sm:space-y-3.5 px-3 sm:px-4">
          <div className="space-y-0.5 sm:space-y-1">
            <h3 className="text-[15px] sm:text-lg font-bold text-forest">לפני שמתחילים</h3>
            <p className="text-gray-700 text-[13px] sm:text-base leading-snug">
              השמות (הזיהוי) הם קיצורי דרך
              <br />
              לסיפור רחב שמורכב ממידע ומחוויה
            </p>
          </div>

          <p className="text-forest text-[15px] sm:text-lg">
            אז, מה הסיפור <strong className="font-bold">שלכם.ן?</strong>
          </p>

          <div className="text-gray-600 text-[13px] sm:text-base leading-snug space-y-1.5 sm:space-y-2">
            <p>
              צאו לשטח, התבוננו וצפו.
              <br />
              עם משקפת, בלי משקפת.
            </p>
            <p>
              הביטו רחב. התבוננו ממוקד.
              <br />
              יש ערך לשהייה ארוכה
            </p>
            <p>
              התחברו לתחושות ולמחשבות
              <br />
              שהתצפית מעוררת
            </p>
            <p>
              הפכו בהן והפכו בהן שוב
              <br />
              וטוו את הסיפור הפרטי שלכם.ן
            </p>
            <p>
              חשוב לשלב פרטי מידע וידע של אחרים
              <br />
              ולהפוך שוב
            </p>
          </div>

          <p className="text-forest font-bold text-[15px] sm:text-lg pt-0.5 sm:pt-1">
            והעיקר, להנות
          </p>
        </div>
      )
    },
    {
      title: 'איך מתחילים?',
      content: (
        <div className="flex flex-col space-y-3 sm:space-y-4 text-right">
          <h3 className="text-sm sm:text-xl font-bold text-forest mb-1 sm:mb-2">מספר דרכים לזיהוי:</h3>
          <ul className="space-y-2 sm:space-y-4 text-[11px] sm:text-base leading-tight sm:leading-normal">
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="bg-forest/10 p-1 sm:p-2 rounded-full text-forest mt-0.5 sm:mt-1"><Check className="w-3.5 h-3.5 sm:w-5 sm:h-5" /></div>
              <div>
                <strong className="block text-gray-800">שאלון מודרך (המומלץ)</strong>
                <span className="text-gray-600">עונים על סדרת שאלות והאפליקציה מצמצמת את התוצאות עבורכם.</span>
              </div>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="bg-emerald-500/10 p-1 sm:p-2 rounded-full text-emerald-600 mt-0.5 sm:mt-1"><Check className="w-3.5 h-3.5 sm:w-5 sm:h-5" /></div>
              <div>
                <strong className="block text-gray-800">סינון חופשי לפי תגיות</strong>
                <span className="text-gray-600">ראיתם מאפיין ברור? בחרו תגיות באופן חופשי.</span>
              </div>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="bg-amber-500/10 p-1 sm:p-2 rounded-full text-amber-600 mt-0.5 sm:mt-1"><Check className="w-3.5 h-3.5 sm:w-5 sm:h-5" /></div>
              <div>
                <strong className="block text-gray-800">מנחי כנפיים וגודל</strong>
                <span className="text-gray-600">מילון חזותי להשוואת גדלים ותנוחות מעוף למעלה.</span>
              </div>
            </li>
          </ul>
        </div>
      )
    },
    {
      title: 'טיפים לזיהוי מוצלח',
      content: (
        <div className="flex flex-col space-y-4 text-right">
          <div className="bg-amber-50 p-2 sm:p-4 rounded-xl border border-amber-100 mb-2 sm:mb-4">
            <h3 className="font-bold text-xs sm:text-base text-amber-800 mb-1 sm:mb-2">💡 הטיפ המנצח</h3>
            <p className="text-[11px] sm:text-base text-amber-900 leading-tight sm:leading-normal">
              לא בטוחים בתשובה? תמיד עדיף לדלג! תשובה שגויה עלולה לסנן את הדורס שראיתם.
            </p>
          </div>
          
          <h3 className="text-xs sm:text-lg font-bold text-forest mb-1 sm:mb-2 mt-2 sm:mt-4">למה כדאי לשים לב?</h3>
          <ul className="list-disc list-inside text-[11px] sm:text-base text-gray-600 space-y-1 sm:space-y-2">
            <li><strong>גודל:</strong> נסו להשוות לציפור מוכרת (עורב, חסידה).</li>
            <li><strong>צללית ותנוחה:</strong> איך הכנפיים בדאייה? (V רדוד, ישר).</li>
            <li><strong>התנהגות:</strong> האם מרפרף במקום או עט למטה?</li>
          </ul>
        </div>
      )
    },
    {
      title: 'הכוונה באפליקציה',
      content: (
        <div className="flex flex-col space-y-4 text-right">
          <p className="text-[11px] sm:text-base text-gray-600 mb-1 sm:mb-2">סימנים שיעזרו לכם במהלך הזיהוי:</p>
          <ul className="space-y-2 sm:space-y-4 text-[10px] sm:text-sm leading-tight sm:leading-normal">
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="bg-gray-100 p-1 sm:p-1.5 rounded-md text-gray-500 mt-0.5"><HelpCircle className="w-3 h-3 sm:w-4 sm:h-4" /></div>
              <div>
                <strong className="block text-gray-800">עזרה</strong>
                <span className="text-gray-600">הסבר נוסף וטיפים.</span>
              </div>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="mt-0.5 shrink-0"><span className="bg-amber-100 border border-amber-400 rounded px-1 sm:px-2 py-0.5 text-[8px] sm:text-[10px] font-bold text-amber-700 inline-block">תרשים עזר</span></div>
              <div>
                <strong className="block text-gray-800">תרשים עזר</strong>
                <span className="text-gray-600">איור להמחשת השאלה.</span>
              </div>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="bg-blue-100 p-1 sm:p-1.5 rounded-md text-blue-700 mt-0.5 shrink-0"><BookOpen className="w-3 h-3 sm:w-4 sm:h-4" /></div>
              <div>
                <strong className="block text-gray-800">מונחון</strong>
                <span className="text-gray-600">הסבר על חלקי גוף מיוחדים.</span>
              </div>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="bg-amber-50 p-1 sm:p-1.5 rounded-md text-amber-500 mt-0.5 border border-amber-100 shrink-0"><Lightbulb className="w-3 h-3 sm:w-4 sm:h-4" /></div>
              <div>
                <strong className="block text-gray-800">טיפ חשוב</strong>
                <span className="text-gray-600">מופיע בשאלון או בתוצאות.</span>
              </div>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="bg-gray-100 p-1 sm:p-1.5 rounded-md text-gray-500 mt-0.5 shrink-0"><span className="font-serif italic font-bold leading-none block w-3 h-3 sm:w-4 sm:h-4 text-center text-[9px] sm:text-xs">i</span></div>
              <div>
                <strong className="block text-gray-800">טקסט תחת השאלה</strong>
                <span className="text-gray-600">מחדד הבדלים דקים.</span>
              </div>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <div className="mt-0.5 shrink-0"><span className="inline-block bg-red-500 text-white text-[8px] sm:text-[10px] px-1 py-0.5 rounded-full">נדיר</span></div>
              <div>
                <strong className="block text-gray-800">נדיר</strong>
                <span className="text-gray-600">סיכוי נמוך לתצפית בארץ.</span>
              </div>
            </li>
          </ul>
        </div>
      )
    },
    {
      title: 'צאו לשטח!',
      content: (
        <div className="flex flex-col items-center text-center space-y-4 mt-6">
          <div className="w-10 h-10 sm:w-16 sm:h-16 bg-forest/10 rounded-full flex items-center justify-center text-forest mb-1 sm:mb-2">
            <Binoculars className="w-5 h-5 sm:w-8 sm:h-8" />
          </div>
          <p className="text-gray-700 text-xs sm:text-lg leading-tight sm:leading-relaxed">
            זיהוי דורסים הוא מיומנות שמתפתחת עם הזמן. האפליקציה תעזור לכם להתחיל, אבל הדרך האמיתית ללמוד היא לצאת לשטח, להסתכל ולנסות שוב.
            <br/><br/>
            <strong className="text-forest text-sm sm:text-xl">בהצלחה!</strong>
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4" dir="rtl">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl flex flex-col max-h-[85vh] sm:max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center py-2 px-3 sm:p-4 border-b border-gray-100">
          <div className="flex space-x-1 space-x-reverse">
            {slides.map((_, idx) => (
              <div 
                key={idx} 
                className={`rounded-full transition-all duration-300 h-1.5 sm:h-2 ${idx === currentSlide ? 'w-4 sm:w-6 bg-forest' : 'w-1.5 sm:w-2 bg-gray-200'}`}
              />
            ))}
          </div>
          <button 
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full p-1.5 sm:p-2 transition-colors"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-6 flex-1 overflow-y-auto">
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <div className="flex flex-col space-y-4">
            
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrev}
                disabled={currentSlide === 0}
                className={`flex items-center gap-1 font-medium text-xs sm:text-base transition-colors ${currentSlide === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:text-forest'}`}
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                הקודם
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-1 font-medium text-xs sm:text-base text-white bg-forest hover:bg-forest-dark px-4 py-1.5 sm:px-6 sm:py-2 rounded-full shadow-sm transition-colors whitespace-nowrap"
              >
                {currentSlide === slides.length - 1 ? 'התחילו לזהות!' : 'הבא'}
                {currentSlide < slides.length - 1 && <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
            </div>

            <label className="flex items-center justify-center gap-2 text-sm text-gray-500 cursor-pointer pt-2">
              <input 
                type="checkbox" 
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
                className="rounded border-gray-300 text-forest focus:ring-forest w-4 h-4"
              />
              <span>אל תראה לי את הודעת הפתיחה שוב</span>
            </label>

          </div>
        </div>

      </div>
    </div>
  );
}
