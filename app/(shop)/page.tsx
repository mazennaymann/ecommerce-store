
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center animate-fadeIn">
      
      {/* قسم الصورة الرئيسية (Hero Section) */}
      <div className="w-full max-w-4xl aspect-[16/9] bg-neutral-900 relative overflow-hidden group cursor-pointer border border-neutral-200">
        
        {/* الصورة الافتراضية - حاطين صورة مؤقتة لتيشيرت أسود من Unsplash */}
        <img 
          src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1600&auto=format&fit=crop" 
          alt="Minimal Black T-Shirt Collection"
          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 ease-out p-1"
        />

        {/* تأثير طبقة غامقة خفيفة وكلام بيظهر بسلاسة لما الماوس ييجي على الصورة */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
          <Link 
            href="/collections/all" 
            className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white text-black font-bold text-xs tracking-[2px] px-6 py-3 uppercase hover:bg-black hover:text-white transition-colors duration-300"
          >
            Shop Collection
          </Link>
        </div>
      </div>

      {/* نص ترحيبي بسيط تحت الصورة اختياري يعكس مود البراند */}
      <div className="text-center mt-12 max-w-md px-4">
        <h2 className="text-xs font-bold tracking-[3px] uppercase mb-3">The Perfect Black Tee</h2>
        <p className="text-xs text-neutral-500 leading-relaxed tracking-wide">
          Premium heavy-weight cotton. Minimal design. Crafted for everyday comfort.
        </p>
      </div>

    </div>
  );
}