import React from "react";
import Link from "next/link";
import {
  Compass,
  Phone,
  Mail,
  MapPin,
  User,
  FileText,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { getSettings } from "@/lib/settings";

export const revalidate = 0;

export default async function Footer() {
  const settings = await getSettings();

  return (
    <footer className="border-t border-thuy-750 bg-thuy-950 text-slate-400 text-sm mt-24">
      {/* Top Banner with Water Motif */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-10">
        {/* Brand & Philosophy */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-thuy-400 to-thuy-700 p-0.5 flex items-center justify-center shadow-glow-cyan">
              <div className="w-full h-full bg-thuy-950 rounded-[10px] flex items-center justify-center">
                <span className="font-display font-black text-white text-base">
                  ACD
                </span>
              </div>
            </div>
            <span className="font-display font-bold text-xl text-white tracking-wide">
              {settings.siteName || "ACD ARCHITECTURE"}
            </span>
          </Link>

          <p className="text-slate-400 text-xs leading-relaxed max-w-sm text-justify">
            {settings.siteDescription ||
              "Studio kiến trúc tiên phong ứng dụng triết lý phong thủy ngũ hành hợp mệnh (Kim - Mộc - Thủy - Hỏa - Thổ). Tối giản, sang trọng và kiến tạo không gian sống tương sinh mang lại thịnh vượng cho từng gia chủ."}
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs text-thuy-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>
              Bản quyền thiết kế độc bản & hồ sơ kỹ thuật số tiêu chuẩn cao.
            </span>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
            Danh Mục Sản Phẩm
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link
                href="/products"
                className="hover:text-thuy-400 transition-colors"
              >
                Tất cả sản phẩm
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="hover:text-thuy-400 transition-colors"
              >
                Giỏ hàng &amp; thanh toán
              </Link>
            </li>
            <a href="https://online.gov.vn/nen-tang/4ac0c3e8-b68d-406f-94f5-8219be5bd19c" target="_blank" title="Đã xác nhận với Bộ Công Thương"><img src="https://fileserver.online.gov.vn/uploads/Resources/iconxacnhan/DaThongBao.png" alt="Đã xác nhận" style="height:44px;" /></a>
          </ul>
        </div>

        {/* Bộ Công Thương Badge */}
        <div className="mt-4">
          <a
            href="https://online.gov.vn/nen-tang/4ac0c3e8-b68d-406f-94f5-8219be5bd19c"
            target="_blank"
            rel="noopener noreferrer"
            title="Đã xác nhận với Bộ Công Thương"
            className="inline-block"
          >
            <img
              src="https://fileserver.online.gov.vn/uploads/Resources/iconxacnhan/DaThongBao.png"
              alt="Đã thông báo Bộ Công Thương"
              className="h-[44px] w-auto"
            />
          </a>
        </div>

        {/* Resources */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
            Tài Nguyên &amp; Dịch Vụ
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link
                href="/products"
                className="hover:text-thuy-400 transition-colors"
              >
                Khám phá sản phẩm
              </Link>
            </li>
            <li>
              <Link
                href="/account"
                className="hover:text-thuy-400 transition-colors"
              >
                Kiểm tra link tải đã mua
              </Link>
            </li>
          </ul>
        </div>

        {/* Policy */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
            Điều Khoản Và Chính Sách Chung
          </h4>
          <ul className="space-y-2 text-xs">
            {(() => {
              let sections: { title: string; content: string }[] = [];
              try {
                const parsed = JSON.parse(settings.privacyPolicy || "[]");
                if (Array.isArray(parsed)) sections = parsed;
              } catch { }
              return sections.map((s, idx) => (
                <li key={idx}>
                  <Link
                    href={`/privacy/${idx}`}
                    className="hover:text-thuy-400 transition-colors whitespace-nowrap"
                  >
                    {s.title || `Hạng mục ${idx + 1}`}
                  </Link>
                </li>
              ));
            })()}
          </ul>
        </div>

        {/* Office Contact */}
        <div className="lg:col-span-2 space-y-3 lg:ml-32">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
            Liên Hệ ACD Studio
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-start gap-2">
              <User className="w-3.5 h-3.5 text-thuy-400 mt-0.5 flex-shrink-0" />
              <span className="whitespace-nowrap">Chủ sở hữu website:</span>
              <span className="break-words">{settings.siteOwner}</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-thuy-400 mt-0.5 flex-shrink-0" />
              <span className="whitespace-nowrap">Địa chỉ:</span>
              <span className="break-words">{settings.contactAddress}</span>
            </li>
            {settings.taxCode && (
              <li className="flex items-start gap-2">
                <FileText className="w-3.5 h-3.5 text-thuy-400 mt-0.5 flex-shrink-0" />
                <span className="whitespace-nowrap">Mã số thuế:</span>
                <span className="break-words">{settings.taxCode}</span>
              </li>
            )}
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-thuy-400 flex-shrink-0" />
              <span>Hotline: {settings.contactPhone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-thuy-400 flex-shrink-0" />
              <a
                href={`mailto:${settings.contactEmail}`}
                className="hover:text-thuy-400 transition-colors"
              >
                Email: {settings.contactEmail}
              </a>
            </li>
            {(settings.facebookUrl ||
              settings.instagramUrl ||
              settings.youtubeUrl) && (
                <li className="flex items-center gap-3 pt-1">
                  {settings.facebookUrl && (
                    <a
                      href={settings.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-thuy-400 transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {settings.instagramUrl && (
                    <a
                      href={settings.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-thuy-400 transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                  {settings.youtubeUrl && (
                    <a
                      href={settings.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-thuy-400 transition-colors"
                    >
                      YouTube
                    </a>
                  )}
                </li>
              )}
          </ul>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-thuy-850 bg-thuy-950/60 py-6">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4 text-slate-500">
          <p className="whitespace-nowrap">
            © {new Date().getFullYear()} ACD Architecture & Interior Design
            Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/admin"
              className="hover:text-thuy-400 transition-colors"
            >
              Hệ thống Quản Trị CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
