import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

export default function NotFound({ message }: { message?: string }) {
  return (
    <div dir="rtl" className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-center font-[Tajawal,sans-serif]">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
        <ShieldAlert className="h-9 w-9" />
      </span>
      <h1 className="text-2xl font-extrabold text-white">404 - الصفحة غير موجودة</h1>
      <p className="max-w-md text-slate-400">{message ?? "الصفحة التي تحاول الوصول إليها غير موجودة."}</p>
      <Link 
        to="/" 
        className="mt-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 transition-colors"
      >
        العودة للرئيسية
      </Link>
    </div>
  );
}
